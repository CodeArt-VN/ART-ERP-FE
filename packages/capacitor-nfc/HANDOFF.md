# Handoff — WIP custom NFC plugin (for dedicated NFC worker)

This folder is **reference WIP only** from the dependency-upgrade agent. A separate worker owns the custom Capacitor NFC plugin (own worktree/PR).

## What is here
- TypeScript wrapper matching `@exxili/capacitor-nfc` API (`NFC`, `onRead`/`onWrite`/`onError`, `writeNDEF`, `startScan`, …)
- Unit tests: `src/payload.spec.ts` (5 passing)
- Native sources forked/patched from `@exxili/capacitor-nfc@0.0.14` (Android Kotlin + iOS Swift from `scripts/fix-exxili-capacitor-nfc.js`)
- Peer: `@capacitor/core` ^9
- Package name draft: `@art-erp/capacitor-nfc`

## App call sites to preserve
- `src/app/modals/nfc-qrcode-scanner-modal/nfc-qrcode-scanner-modal.component.ts`
- `src/app/pages/CRM/member-card/write-nfc-modal/write-nfc-modal.page.ts`
- Android: `NFC` permission in manifest; iOS: need `NFCReaderUsageDescription` + NFC Tag Reading entitlement (Info.plist currently missing NFC usage string)

## Do not treat this as the final PR deliverable
Dependency-upgrade PR will upgrade Capacitor to 9 and temporarily note NFC as blocked/waiting for your PR. Replace `@exxili/capacitor-nfc` via your PR; this tree is only a starting point.
