import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
	buildTextPayload,
	buildUriPayload,
	decodeTextRecord,
	decodeUriRecord,
	encodeWriteRecords,
	mapPayloadTo,
	toStringPayload,
} from './payload.ts';

describe('NFC payload helpers', () => {
	it('encodes Well Known Text (T) with language prefix', () => {
		const encoded = buildTextPayload('{"IDBP":123}', 'en');
		assert.equal(encoded[0] & 0x3f, 2); // 'en'
		const decoded = decodeTextRecord(Uint8Array.from(encoded));
		assert.equal(decoded, '{"IDBP":123}');
	});

	it('encodes and decodes Well Known URI (U)', () => {
		// Prefix 0x04 = "https://"; remainder is host/path only.
		const encoded = buildUriPayload('codeart.vn', 0x04);
		assert.equal(encoded[0], 0x04);
		assert.equal(decodeUriRecord(Uint8Array.from(encoded)), 'https://codeart.vn');
		assert.equal(toStringPayload('U', Uint8Array.from(encoded)), 'https://codeart.vn');
	});

	it('encodeWriteRecords formats type T string payloads', () => {
		const msg = encodeWriteRecords({
			records: [{ type: 'T', payload: JSON.stringify({ IDBP: 42 }) }],
		});
		assert.equal(msg.records.length, 1);
		assert.equal(msg.records[0].type, 'T');
		assert.ok(Array.isArray(msg.records[0].payload));
		assert.equal(toStringPayload('T', Uint8Array.from(msg.records[0].payload)), '{"IDBP":42}');
	});

	it('encodeWriteRecords formats type U string payloads', () => {
		// Wrapper uses prefix 0x00 (empty) so full URI strings round-trip as-is.
		const msg = encodeWriteRecords({
			records: [{ type: 'U', payload: 'https://example.com' }],
		});
		assert.equal(msg.records[0].type, 'U');
		assert.equal(toStringPayload('U', Uint8Array.from(msg.records[0].payload as number[])), 'https://example.com');
	});

	it('encodeWriteRecords rejects empty records', () => {
		assert.throws(() => encodeWriteRecords({ records: [] }), /At least one NDEF record/);
	});

	it('encodeWriteRecords rawMode skips T framing', () => {
		const msg = encodeWriteRecords({
			rawMode: true,
			records: [{ type: 'T', payload: 'hello' }],
		});
		assert.deepEqual(msg.records[0].payload, Array.from(new TextEncoder().encode('hello')));
	});

	it('encodeWriteRecords keeps number[] and Uint8Array payloads', () => {
		const fromArray = encodeWriteRecords({
			records: [{ type: 'T', payload: [1, 2, 3] }],
		});
		assert.deepEqual(fromArray.records[0].payload, [1, 2, 3]);

		const fromBytes = encodeWriteRecords({
			records: [{ type: 'X', payload: Uint8Array.from([9, 8]) }],
		});
		assert.deepEqual(fromBytes.records[0].payload, [9, 8]);
	});

	it('mapPayloadTo string() decodes base64 text records and keeps tagInfo', () => {
		const textBytes = Uint8Array.from(buildTextPayload('member-1'));
		const b64 = Buffer.from(textBytes).toString('base64');
		const mapped = mapPayloadTo('string', {
			messages: [{ records: [{ type: 'T', payload: b64 }] }],
			tagInfo: { uid: 'AABBCCDD', type: 'MiFare' },
		});
		assert.equal(mapped.messages[0].records[0].payload, 'member-1');
		assert.equal(mapped.tagInfo?.uid, 'AABBCCDD');
	});

	it('mapPayloadTo supports base64 / uint8Array / numberArray', () => {
		const textBytes = Uint8Array.from(buildTextPayload('x'));
		const b64 = Buffer.from(textBytes).toString('base64');
		const data = { messages: [{ records: [{ type: 'T', payload: b64 }] }] };

		assert.equal(mapPayloadTo('b64', data).messages[0].records[0].payload, b64);
		assert.deepEqual(
			Array.from(mapPayloadTo('uint8Array', data).messages[0].records[0].payload as Uint8Array),
			Array.from(textBytes),
		);
		assert.deepEqual(mapPayloadTo('numberArray', data).messages[0].records[0].payload, Array.from(textBytes));
	});
});
