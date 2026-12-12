import type { NFCPlugin } from './definitions.js';
export * from './definitions.js';
export { encodeWriteRecords, mapPayloadTo, buildTextPayload, buildUriPayload, decodeTextRecord, toStringPayload } from './payload.js';
export declare const NFC: NFCPlugin;
