/** Variable schema supplied by the parent screen. The editor does not hardcode the catalog. */
export type ContractEditorVariable = {
	code: string;
	name: string;
	order: number;
	group?: string;
	icon?: string;
	color?: string;
	description?: string;
	required?: boolean;
	defaultValue?: string;
	dataType?: 'text' | 'date' | 'number' | 'money';
};

/** Bracket variables such as [guest_name] found in template HTML. */
export function contractEditorVariablesInHtml(html?: string | null): string[] {
	const found = String(html || '').match(/\[[A-Za-z][A-Za-z0-9_]*\]/g) || [];
	return [...new Set(found)];
}

/** Keep required schema fields, then sort by group and display order. */
export function normalizeContractEditorVariables(rows: ContractEditorVariable[] | null | undefined): ContractEditorVariable[] {
	return (Array.isArray(rows) ? rows : [])
		.filter((row) => String(row?.code || '').trim() && String(row?.name || '').trim() && Number.isFinite(Number(row?.order)))
		.map((row) => ({
			code: String(row.code).trim(),
			name: String(row.name).trim(),
			order: Number(row.order),
			group: String(row.group || '').trim() || undefined,
			icon: row.icon ? String(row.icon).trim() : undefined,
			color: row.color ? String(row.color).trim() : undefined,
			description: row.description ? String(row.description).trim() : undefined,
			required: !!row.required,
			defaultValue: row.defaultValue != null && String(row.defaultValue).length ? String(row.defaultValue) : undefined,
			dataType: row.dataType,
		}))
		.sort((a, b) => String(a.group || '').localeCompare(String(b.group || '')) || a.order - b.order || a.name.localeCompare(b.name));
}

/** Insert picker search matches the variable name or its description. */
export function contractEditorVariableMatches(term: string, item: ContractEditorVariable | null | undefined): boolean {
	const q = String(term || '')
		.trim()
		.toLowerCase();
	if (!q) return true;
	const name = String(item?.name || '').toLowerCase();
	const description = String(item?.description || '').toLowerCase();
	const code = String(item?.code || '').toLowerCase();
	const group = String(item?.group || '').toLowerCase();
	return name.includes(q) || description.includes(q) || code.includes(q) || group.includes(q);
}

/** Text inserted at the caret: default value when the parent set one, otherwise [code]. */
export function contractEditorInsertText(item: ContractEditorVariable | null | undefined): string {
	if (!item?.code) return '';
	if (item.defaultValue) return item.defaultValue;
	return '[' + item.code + ']';
}

/** Pull paragraph text out of WordprocessingML so an uploaded file can open in the editor. */
export function htmlFromWordprocessingXml(xml: string): string {
	const paragraphs = String(xml || '').match(/<w:p[\s>][\s\S]*?<\/w:p>/g) || [];
	const lines = paragraphs
		.map((paragraph) => {
			const texts = paragraph.match(/<w:t[^>]*>[\s\S]*?<\/w:t>/g) || [];
			return texts
				.map((node) =>
					node
						.replace(/<[^>]+>/g, '')
						.replace(/&amp;/g, '&')
						.replace(/&lt;/g, '<')
						.replace(/&gt;/g, '>')
						.replace(/&quot;/g, '"')
				)
				.join('');
		})
		.filter((line) => line.trim().length > 0);
	return lines.map((line) => '<p>' + escapeHtml(line) + '</p>').join('');
}

export async function readDocxDocumentXml(file: File): Promise<string> {
	const buffer = await file.arrayBuffer();
	const bytes = new Uint8Array(buffer);
	const entry = findZipEntry(bytes, 'word/document.xml');
	if (!entry) throw new Error('Cannot read Word file');
	if (entry.method === 0) return new TextDecoder().decode(entry.data);
	if (entry.method !== 8) throw new Error('Cannot read Word file');
	const stream = new Blob([zipEntryBytes(entry.data)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
	const out = await new Response(stream).arrayBuffer();
	return new TextDecoder().decode(out);
}

function escapeHtml(value: string): string {
	return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Copy zip bytes onto a plain ArrayBuffer so Blob accepts them under strict DOM types. */
function zipEntryBytes(data: Uint8Array): ArrayBuffer {
	const copy = new Uint8Array(data.byteLength);
	copy.set(data);
	return copy.buffer;
}

function findZipEntry(bytes: Uint8Array, name: string): { method: number; data: Uint8Array } | null {
	let offset = 0;
	while (offset + 30 < bytes.length) {
		if (bytes[offset] !== 0x50 || bytes[offset + 1] !== 0x4b || bytes[offset + 2] !== 0x03 || bytes[offset + 3] !== 0x04) break;
		const method = bytes[offset + 8] | (bytes[offset + 9] << 8);
		const compressed = bytes[offset + 18] | (bytes[offset + 19] << 8) | (bytes[offset + 20] << 16) | (bytes[offset + 21] << 24);
		const nameLen = bytes[offset + 26] | (bytes[offset + 27] << 8);
		const extraLen = bytes[offset + 28] | (bytes[offset + 29] << 8);
		const fileName = new TextDecoder().decode(bytes.subarray(offset + 30, offset + 30 + nameLen));
		const dataStart = offset + 30 + nameLen + extraLen;
		const data = bytes.subarray(dataStart, dataStart + compressed);
		if (fileName === name) return { method, data };
		offset = dataStart + compressed;
	}
	return null;
}
