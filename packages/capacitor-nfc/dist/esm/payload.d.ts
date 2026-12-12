import type { NDEFMessages, NDEFRecord, NDEFWriteOptions, PayloadType } from './definitions.js';
/** Decode a base64 string into a Uint8Array (browser-safe). */
export declare const decodeBase64ToBytes: (base64Payload: string) => Uint8Array;
/** Parse NFC Forum "Text" (Well Known 'T') records according to spec. */
export declare const decodeTextRecord: (bytes: Uint8Array) => string;
export declare const decodeUriRecord: (bytes: Uint8Array) => string;
export declare const toStringPayload: (recordType: string, bytes: Uint8Array) => string;
export type PayloadMapType = 'b64' | 'uint8Array' | 'numberArray' | 'string';
export declare const mapPayloadTo: (type: PayloadMapType, data: NDEFMessages) => NDEFMessages<any>;
export declare const buildTextPayload: (text: string, lang?: string) => number[];
export declare const buildUriPayload: (uri: string, prefixCode?: number) => number[];
/** Encode write options into the number[] payload shape expected by native writeNDEF. */
export declare const encodeWriteRecords: <T extends PayloadType>(options?: NDEFWriteOptions<T>) => {
    records: NDEFRecord<number[]>[];
};
