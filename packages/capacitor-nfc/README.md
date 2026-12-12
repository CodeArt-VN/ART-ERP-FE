# @art-erp/capacitor-nfc

In-repo Capacitor NFC plugin for ART-ERP (NDEF read/write). Replaces `@exxili/capacitor-nfc` while keeping the same TypeScript surface used by the app:

- `NFC.isSupported()` / `NFC.getStatus()`
- `NFC.startScan({ mode: 'auto' | 'full' | 'compat' | 'ndef' })`
- `NFC.cancelScan()` / `NFC.cancelWriteAndroid()`
- `NFC.writeNDEF({ records, rawMode? })`
- `NFC.onRead` / `NFC.onWrite` / `NFC.onError` (and native events `nfcTag`, `nfcWriteSuccess`, `nfcError`)
- Payload helpers: `string()` / `base64()` / `uint8Array()` / `numberArray()` on read results
- `tagInfo.uid` on read/write (required for MemberCard.Code)

Peer dependency: `@capacitor/core` **>= 8** (developed against Capacitor **9.x** latest).

## App call sites

| Screen | Usage |
| --- | --- |
| `nfc-qrcode-scanner-modal` | `isSupported`, `startScan({ mode: 'auto' })` (iOS), `onRead` / `onError`, `cancelScan` |
| `write-nfc-modal` | `isSupported`, `writeNDEF` (type `T` JSON `{ IDBP }`), `onWrite` / `onError`, `cancelScan` + `cancelWriteAndroid` |

## Native project requirements

- **Android**: `android.permission.NFC` (+ optional `android.hardware.nfc`) — already present in the app manifest. Foreground dispatch handles read/write; `startScan` / `cancelScan` are no-ops for API parity.
- **iOS**:
  - `NFCReaderUsageDescription` in `Info.plist`
  - Capability **Near Field Communication Tag Reading** on the App ID / provisioning profile (`com.apple.developer.nfc.readersession.formats` including NDEF)
  - Device + physical tags required; Simulator cannot exercise CoreNFC

## Integrate

```bash
# package.json dependency (app root)
"@art-erp/capacitor-nfc": "file:packages/capacitor-nfc"

# imports
import { NFC, NDEFWriteOptions } from '@art-erp/capacitor-nfc';

npx cap sync
```

Remove `@exxili/capacitor-nfc` and the `scripts/fix-exxili-capacitor-nfc.js` postinstall patch once this package is wired.

## Develop / verify

```bash
cd packages/capacitor-nfc
npm install
npm run lint
npm test
npm run build
```

## Device test checklist

1. **iOS read (POS / membership scan)**: open NFC scanner → tap card → `tagInfo.uid` + NDEF text `{ IDBP }` resolve contact.
2. **iOS write (CRM Member Card)**: write flow → system sheet → success returns UID → MemberCard.Code saved.
3. **iOS cancel**: dismiss system sheet → UI shows canceled (error `canceled`), no stuck session.
4. **iOS entitlement fallback**: without advanced tag entitlement, `mode: 'auto'` should fall back to compat/NDEF; scanner ignores pure fallback metadata (`tagInfo.fallback === true`).
5. **Android read**: bring tag while app foregrounded → `nfcTag` with UID/payload (no `startScan` required).
6. **Android write**: `writeNDEF` then tap tag → `nfcWriteSuccess` includes `tagInfo.uid`; `cancelWriteAndroid` exits write mode.
