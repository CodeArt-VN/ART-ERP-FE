# @hungvq/capacitor-nfc

Capacitor 9+ NFC plugin (NDEF read/write) used by ART-ERP. Drop-in replacement for `@exxili/capacitor-nfc`.

## Install

```bash
npm install @hungvq/capacitor-nfc
npx cap sync
```

## Usage

```ts
import { NFC } from '@hungvq/capacitor-nfc';

await NFC.startScanning();
const sub = await NFC.onRead((event) => {
  console.log(event);
});
```

Peer dependency: `@capacitor/core >= 9`.
