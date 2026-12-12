import type { NDEFMessages, NDEFRecord, NDEFWriteOptions, PayloadType } from './definitions.js';

/** Decode a base64 string into a Uint8Array (browser-safe). */
export const decodeBase64ToBytes = (base64Payload: string): Uint8Array => {
	const bin = atob(base64Payload);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
};

/** Parse NFC Forum "Text" (Well Known 'T') records according to spec. */
export const decodeTextRecord = (bytes: Uint8Array): string => {
	if (bytes.length === 0) return '';
	const status = bytes[0];
	const isUTF16 = (status & 0x80) !== 0;
	const langLength = status & 0x3f;
	if (1 + langLength > bytes.length) return '';
	const textBytes = bytes.slice(1 + langLength);
	try {
		const decoder = new TextDecoder(isUTF16 ? 'utf-16' : 'utf-8');
		return decoder.decode(textBytes);
	} catch {
		return Array.from(textBytes)
			.map((b) => String.fromCharCode(b))
			.join('');
	}
};

const URI_PREFIX = [
	'',
	'http://www.',
	'https://www.',
	'http://',
	'https://',
	'tel:',
	'mailto:',
	'ftp://anonymous:anonymous@',
	'ftp://ftp.',
	'ftps://',
	'sftp://',
	'smb://',
	'nfs://',
	'ftp://',
	'dav://',
	'news:',
	'telnet://',
	'imap:',
	'rtsp://',
	'urn:',
	'pop:',
	'sip:',
	'sips:',
	'tftp:',
	'btspp://',
	'btl2cap://',
	'btgoep://',
	'tcpobex://',
	'irdaobex://',
	'file://',
	'urn:epc:id:',
	'urn:epc:tag:',
	'urn:epc:pat:',
	'urn:epc:raw:',
	'urn:epc:',
	'urn:nfc:',
];

export const decodeUriRecord = (bytes: Uint8Array): string => {
	if (bytes.length === 0) return '';
	const prefixIndex = bytes[0];
	const prefix = URI_PREFIX[prefixIndex] || '';
	const remainder = bytes.slice(1);
	try {
		return prefix + new TextDecoder('utf-8').decode(remainder);
	} catch {
		return (
			prefix +
			Array.from(remainder)
				.map((b) => String.fromCharCode(b))
				.join('')
		);
	}
};

export const toStringPayload = (recordType: string, bytes: Uint8Array): string => {
	if (recordType === 'T') return decodeTextRecord(bytes);
	if (recordType === 'U') return decodeUriRecord(bytes);
	try {
		return new TextDecoder('utf-8').decode(bytes);
	} catch {
		return Array.from(bytes)
			.map((c) => String.fromCharCode(c))
			.join('');
	}
};

export type PayloadMapType = 'b64' | 'uint8Array' | 'numberArray' | 'string';

export const mapPayloadTo = (type: PayloadMapType, data: NDEFMessages): NDEFMessages<any> => {
	return {
		messages: data.messages.map((message) => ({
			records: message.records.map((record) => {
				const bytes = decodeBase64ToBytes(record.payload as string);
				let payload: PayloadType;
				switch (type) {
					case 'b64':
						payload = record.payload as string;
						break;
					case 'uint8Array':
						payload = bytes;
						break;
					case 'numberArray':
						payload = Array.from(bytes);
						break;
					case 'string':
						payload = toStringPayload(record.type, bytes);
						break;
					default:
						payload = record.payload;
				}
				return { type: record.type, payload };
			}),
		})),
		tagInfo: data.tagInfo,
	};
};

export const buildTextPayload = (text: string, lang = 'en'): number[] => {
	const langBytes = Array.from(new TextEncoder().encode(lang));
	const textBytes = Array.from(new TextEncoder().encode(text));
	const status = langBytes.length & 0x3f;
	return [status, ...langBytes, ...textBytes];
};

export const buildUriPayload = (uri: string, prefixCode = 0x00): number[] => {
	const uriBytes = Array.from(new TextEncoder().encode(uri));
	return [prefixCode, ...uriBytes];
};

/** Encode write options into the number[] payload shape expected by native writeNDEF. */
export const encodeWriteRecords = <T extends PayloadType>(options?: NDEFWriteOptions<T>): { records: NDEFRecord<number[]>[] } => {
	const recordsArray = options?.records ?? [];
	if (recordsArray.length === 0) throw new Error('At least one NDEF record is required');
	const isRawMode = options?.rawMode === true;

	return {
		records: recordsArray.map((record) => {
			let payload: number[] | null = null;
			if (typeof record.payload === 'string') {
				if (isRawMode) {
					payload = Array.from(new TextEncoder().encode(record.payload));
				} else if (record.type === 'T') {
					payload = buildTextPayload(record.payload);
				} else if (record.type === 'U') {
					payload = buildUriPayload(record.payload);
				} else {
					payload = Array.from(new TextEncoder().encode(record.payload));
				}
			} else if (Array.isArray(record.payload)) {
				payload = record.payload;
			} else if (record.payload instanceof Uint8Array) {
				payload = Array.from(record.payload);
			}
			if (!payload) throw new Error('Unsupported payload type');
			return { type: record.type, payload };
		}),
	};
};
