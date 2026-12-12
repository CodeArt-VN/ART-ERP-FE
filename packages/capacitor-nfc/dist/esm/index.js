import { registerPlugin } from '@capacitor/core';
import { encodeWriteRecords, mapPayloadTo } from './payload.js';
const NFCPlug = registerPlugin('NFC', {
    web: () => import('./web.js').then((m) => new m.NFCWeb()),
});
export * from './definitions.js';
export { encodeWriteRecords, mapPayloadTo, buildTextPayload, buildUriPayload, decodeTextRecord, toStringPayload } from './payload.js';
export const NFC = {
    isSupported: NFCPlug.isSupported.bind(NFCPlug),
    startScan: (options) => {
        const normalizedOptions = {};
        if (options) {
            for (const [key, value] of Object.entries(options)) {
                if (value !== undefined && value !== null) {
                    normalizedOptions[key] = value;
                }
            }
        }
        return NFCPlug.startScan(normalizedOptions);
    },
    cancelScan: NFCPlug.cancelScan?.bind(NFCPlug) ?? (async () => undefined),
    cancelWriteAndroid: NFCPlug.cancelWriteAndroid.bind(NFCPlug),
    onRead: (func) => {
        NFC.wrapperListeners.push(func);
        return () => {
            NFC.wrapperListeners = NFC.wrapperListeners.filter((l) => l !== func);
        };
    },
    onWrite: (func) => {
        let handle;
        NFCPlug.addListener('nfcWriteSuccess', (data) => func(data)).then((h) => (handle = h));
        return () => {
            try {
                handle?.remove?.();
            }
            catch {
                /* empty */
            }
        };
    },
    onError: (errorFn) => {
        let handle;
        NFCPlug.addListener('nfcError', errorFn).then((h) => (handle = h));
        return () => {
            try {
                handle?.remove?.();
            }
            catch {
                /* empty */
            }
        };
    },
    removeAllListeners: (eventName) => {
        NFC.wrapperListeners = [];
        return NFCPlug.removeAllListeners(eventName);
    },
    wrapperListeners: [],
    async writeNDEF(options) {
        const ndefMessage = encodeWriteRecords(options);
        // Preserve native resolve payload (iOS returns tagInfo/success; Android may be empty).
        return NFCPlug.writeNDEF(ndefMessage);
    },
    getStatus: NFCPlug.getStatus.bind(NFCPlug),
};
NFCPlug.addListener('nfcTag', (data) => {
    const wrappedData = {
        base64() {
            return mapPayloadTo('b64', data);
        },
        string() {
            return mapPayloadTo('string', data);
        },
        uint8Array() {
            return mapPayloadTo('uint8Array', data);
        },
        numberArray() {
            return mapPayloadTo('numberArray', data);
        },
    };
    for (const listener of NFC.wrapperListeners) {
        listener(wrappedData);
    }
});
