import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildTextPayload, decodeTextRecord, encodeWriteRecords, mapPayloadTo, toStringPayload } from './payload.ts';

describe('NFC payload helpers', () => {
	it('encodes Well Known Text (T) with language prefix', () => {
		const encoded = buildTextPayload('{"IDBP":123}', 'en');
		assert.equal(encoded[0] & 0x3f, 2); // 'en'
		const decoded = decodeTextRecord(Uint8Array.from(encoded));
		assert.equal(decoded, '{"IDBP":123}');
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
});
