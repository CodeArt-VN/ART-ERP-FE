import Foundation
import CoreNFC

@objc public class NFCWriter: NSObject, NFCTagReaderSessionDelegate {
    private var writerSession: NFCTagReaderSession?
    private var messageToWrite: NFCNDEFMessage?
    private var didCompleteSuccessfully = false
    /// True once we already delivered success/failure to JS; ignore the follow-up UserCanceled invalidation.
    private var didReportOutcome = false

    public var onWriteSuccess: (([String: Any]?) -> Void)?
    public var onError: ((Error) -> Void)?

    @objc public func startWriting(message: NFCNDEFMessage) {
        print("NFCWriter startWriting called")
        self.messageToWrite = message
        self.didCompleteSuccessfully = false
        self.didReportOutcome = false

        guard NFCTagReaderSession.readingAvailable else {
            print("NFC writing not supported on this device")
            onError?(NSError(domain: "NFCWriter", code: -1, userInfo: [NSLocalizedDescriptionKey: "NFC writing is not supported on this device."]))
            return
        }

        guard let session = NFCTagReaderSession(pollingOption: [.iso14443, .iso15693, .iso18092], delegate: self, queue: nil) else {
            print("Failed to create NFCTagReaderSession")
            onError?(NSError(domain: "NFCWriter", code: -2, userInfo: [NSLocalizedDescriptionKey: "Failed to create NFC write session."]))
            return
        }

        writerSession = session
        writerSession?.alertMessage = "Hold your iPhone near the NFC tag to write."
        writerSession?.begin()
    }

    public func tagReaderSessionDidBecomeActive(_ session: NFCTagReaderSession) {}

    public func tagReaderSession(_ session: NFCTagReaderSession, didInvalidateWithError error: Error) {
        print("NFC writer session error: \(error.localizedDescription)")
        if session !== writerSession {
            return
        }
        writerSession = nil

        // Successful writes also invalidate the session and often report UserCanceled.
        if didCompleteSuccessfully || didReportOutcome {
            didCompleteSuccessfully = false
            didReportOutcome = false
            return
        }

        onError?(error)
    }

    public func tagReaderSession(_ session: NFCTagReaderSession, didDetect tags: [NFCTag]) {
        if tags.count > 1 {
            let retryInterval = DispatchTimeInterval.milliseconds(500)
            session.alertMessage = "More than one tag detected. Please try again."
            DispatchQueue.global().asyncAfter(deadline: .now() + retryInterval) {
                session.restartPolling()
            }
            return
        }

        guard let tag = tags.first else { return }
        let tagInfo = extractTagInfo(from: tag)

        session.connect(to: tag) { error in
            if let error = error {
                self.fail(session, message: "Unable to connect to tag.", error: error)
                return
            }

            guard let ndefTag = self.asNDEFTag(tag) else {
                self.fail(
                    session,
                    message: "Tag does not support NDEF.",
                    error: NSError(domain: "NFCWriter", code: -1, userInfo: [NSLocalizedDescriptionKey: "Tag does not support NDEF."])
                )
                return
            }

            ndefTag.queryNDEFStatus { status, _, error in
                if let error = error {
                    self.fail(session, message: "Unable to query the NDEF status of tag.", error: error)
                    return
                }

                switch status {
                case .notSupported:
                    self.fail(
                        session,
                        message: "Tag is not NDEF compliant.",
                        error: NSError(domain: "NFCWriter", code: -3, userInfo: [NSLocalizedDescriptionKey: "Tag is not NDEF compliant."])
                    )
                case .readOnly:
                    self.fail(
                        session,
                        message: "Tag is read-only.",
                        error: NSError(domain: "NFCWriter", code: -4, userInfo: [NSLocalizedDescriptionKey: "Tag is read-only."])
                    )
                case .readWrite:
                    guard let message = self.messageToWrite else {
                        self.fail(
                            session,
                            message: "No message to write.",
                            error: NSError(domain: "NFCWriter", code: -5, userInfo: [NSLocalizedDescriptionKey: "No message to write."])
                        )
                        return
                    }

                    ndefTag.writeNDEF(message) { error in
                        if let error = error {
                            self.fail(session, message: "Failed to write NDEF message.", error: error)
                            return
                        }

                        session.alertMessage = "NDEF message written successfully."
                        self.didCompleteSuccessfully = true
                        self.onWriteSuccess?(tagInfo)
                        session.invalidate()
                    }
                @unknown default:
                    self.fail(
                        session,
                        message: "Unknown NDEF tag status.",
                        error: NSError(domain: "NFCWriter", code: -6, userInfo: [NSLocalizedDescriptionKey: "Unknown NDEF tag status."])
                    )
                }
            }
        }
    }

    /// Report the real failure to JS before invalidating; CoreNFC often follows with UserCanceled.
    private func fail(_ session: NFCTagReaderSession, message: String, error: Error) {
        didReportOutcome = true
        onError?(error)
        session.invalidate(errorMessage: message)
    }

    private func asNDEFTag(_ tag: NFCTag) -> NFCNDEFTag? {
        switch tag {
        case .iso7816(let iso7816Tag):
            return iso7816Tag
        case .miFare(let miFareTag):
            return miFareTag
        case .feliCa(let feliCaTag):
            return feliCaTag
        case .iso15693(let iso15693Tag):
            return iso15693Tag
        @unknown default:
            return nil
        }
    }

    private func extractTagInfo(from tag: NFCTag) -> [String: Any] {
        var tagInfo: [String: Any] = [:]
        var techTypes: [String] = []
        var uid: String = ""

        switch tag {
        case .iso7816(let iso7816Tag):
            uid = iso7816Tag.identifier.map { String(format: "%02X", $0) }.joined()
            techTypes.append("ISO7816")
            tagInfo["type"] = "ISO7816"

        case .miFare(let miFareTag):
            uid = miFareTag.identifier.map { String(format: "%02X", $0) }.joined()
            techTypes.append("MiFare")
            tagInfo["type"] = "MiFare"

        case .feliCa(let feliCaTag):
            uid = feliCaTag.currentIDm.map { String(format: "%02X", $0) }.joined()
            techTypes.append("FeliCa")
            tagInfo["type"] = "FeliCa"

        case .iso15693(let iso15693Tag):
            uid = iso15693Tag.identifier.map { String(format: "%02X", $0) }.joined()
            techTypes.append("ISO15693")
            tagInfo["type"] = "ISO15693"

        @unknown default:
            techTypes.append("Unknown")
            tagInfo["type"] = "Unknown"
        }

        tagInfo["uid"] = uid
        tagInfo["techTypes"] = techTypes
        return tagInfo
    }
}
