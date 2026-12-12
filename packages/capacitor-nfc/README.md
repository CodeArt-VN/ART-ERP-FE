# @art-erp/capacitor-nfc

In-repo Capacitor 9 NFC plugin for ART-ERP (NDEF read/write). Replaces `@exxili/capacitor-nfc` while keeping the same TypeScript surface (`NFC`, `NDEFWriteOptions`, `onRead` / `onWrite` / `onError`, `startScan({ mode })`, `writeNDEF`, `cancelScan`, `cancelWriteAndroid`, `isSupported`).

## API used by the app

| Method / event | Purpose |
| --- | --- |
| `isSupported()` | Gate native NFC flows |
| `startScan({ mode: 'auto' \| 'full' \| 'compat' \| 'ndef' })` | iOS/Android read session (UID via tag session on iOS) |
| `onRead` / `nfcTag` | Deliver NDEF + `tagInfo.uid` |
| `writeNDEF({ records: [{ type: 'T', payload }] })` | Write member-card JSON |
| `onWrite` / `nfcWriteSuccess` | Write success + `tagInfo` |
| `onError` / `nfcError` | Cancel / hardware errors (`error: 'canceled'`) |
| `cancelScan` / `cancelWriteAndroid` | Tear down sessions |

## Native project requirements

- **Android**: `android.permission.NFC` + optional `android.hardware.nfc` (already in app manifest).
- **iOS**: `NFCReaderUsageDescription` in `Info.plist`, and Near Field Communication Tag Reading entitlement (`com.apple.developer.nfc.readersession.formats` / NDEF) on the signing profile. Device testing is required for Cap sync builds.

## Develop

```bash
cd plugins/capacitor-nfc && npm install && npm test && npm run build
```
