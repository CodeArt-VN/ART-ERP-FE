import {
	contractEditorInsertText,
	contractEditorVariableMatches,
	contractEditorVariablesInHtml,
	htmlFromWordprocessingXml,
	normalizeContractEditorVariables,
} from './contract-editor.util';

describe('contract-editor.util', () => {
	it('reads bracket variables from template html', () => {
		expect(contractEditorVariablesInHtml('<p>Khách [guest_name], ký [sign_date].</p>')).toEqual(['[guest_name]', '[sign_date]']);
	});

	it('keeps schema fields and sorts by group then order', () => {
		const rows = normalizeContractEditorVariables([
			{ code: 'sign_date', name: 'Ngày ký', order: 1, group: 'Ngày tháng', icon: 'calendar-outline', color: 'tertiary', description: 'Ngày hai bên ký', required: true },
			{ code: 'guest_name', name: 'Tên khách', order: 2, group: 'Khách hàng', description: 'Tên người đặt tiệc' },
			{ code: 'contract_code', name: 'Mã hợp đồng', order: 1, group: 'Hợp đồng', defaultValue: 'HD-MAU' },
			{ code: '', name: 'Thiếu mã', order: 9 },
		]);
		expect(rows.map((row) => row.code)).toEqual(['contract_code', 'guest_name', 'sign_date']);
		expect(rows[2].required).toBe(true);
		expect(rows[0].defaultValue).toBe('HD-MAU');
	});

	it('searches variables by name, code, group, or description', () => {
		const guest = { code: 'guest_name', name: 'Tên khách', order: 1, group: 'Khách hàng', description: 'Người đặt tiệc' };
		expect(contractEditorVariableMatches('khách', guest)).toBe(true);
		expect(contractEditorVariableMatches('đặt tiệc', guest)).toBe(true);
		expect(contractEditorVariableMatches('guest_name', guest)).toBe(true);
		expect(contractEditorVariableMatches('sảnh', guest)).toBe(false);
	});

	it('inserts the default value when the parent set one', () => {
		expect(contractEditorInsertText({ code: 'contract_code', name: 'Mã hợp đồng', order: 1, defaultValue: 'HD-MAU' })).toBe('HD-MAU');
		expect(contractEditorInsertText({ code: 'guest_name', name: 'Tên khách', order: 1 })).toBe('[guest_name]');
	});

	it('turns Word paragraphs into html and keeps variables', () => {
		const xml = '<w:document><w:p><w:r><w:t>Khách [guest_name]</w:t></w:r></w:p><w:p><w:r><w:t>Ngày ký [sign_date]</w:t></w:r></w:p></w:document>';
		const html = htmlFromWordprocessingXml(xml);
		expect(html).toContain('[guest_name]');
		expect(html).toContain('[sign_date]');
		expect(contractEditorVariablesInHtml(html)).toEqual(['[guest_name]', '[sign_date]']);
	});
});
