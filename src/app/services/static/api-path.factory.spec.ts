import { makeApiPath, resourceKeyToPath, SUBMIT_PATH_EXCEPTIONS } from './api-path.factory';

describe('api-path.factory', () => {
	it('resourceKeyToPath replaces underscores', () => {
		expect(resourceKeyToPath('BANK_IncomingPayment')).toBe('BANK/IncomingPayment');
		expect(resourceKeyToPath('HRM_StaffPayroll')).toBe('HRM/StaffPayroll');
	});

	it('makeApiPath builds CRUD urls', () => {
		const p = makeApiPath('BANK_IncomingPayment');
		expect(p.getList.method).toBe('GET');
		expect(p.getList.url()).toBe('BANK/IncomingPayment');
		expect(p.getItem.url(9)).toBe('BANK/IncomingPayment/9');
		expect(p.postItem.url()).toBe('BANK/IncomingPayment');
		expect(p.delItem.url(9)).toBe('BANK/IncomingPayment/9');
		expect(p.getSearchList.url()).toBe('BANK/IncomingPayment/Search');
		expect(p.disableItem.url(1)).toBe('BANK/IncomingPayment/Disable/1');
		expect(p.enableItem.url(1)).toBe('BANK/IncomingPayment/Enable/1');
		expect(p.changeBranch.url()).toBe('BANK/IncomingPayment/ChangeBranch');
		expect(p.getExport.url()).toBe('BANK/IncomingPayment/Export');
		expect(p.postImport.url()).toBe('BANK/IncomingPayment/Import');
	});

	it('makeApiPath includes approval convention', () => {
		const p = makeApiPath('PURCHASE_Order');
		expect(p.approve.url()).toBe('PURCHASE/Order/Approve');
		expect(p.submitForApproval.url()).toBe('PURCHASE/Order/SubmitForApproval');
		expect(p.disapprove.url()).toBe('PURCHASE/Order/Disapprove');
		expect(p.cancel.url()).toBe('PURCHASE/Order/Cancel');
	});

	it('HRM exceptions use /Submit', () => {
		for (const key of SUBMIT_PATH_EXCEPTIONS) {
			const p = makeApiPath(key);
			expect(p.submitForApproval.url()).toBe(resourceKeyToPath(key) + '/Submit');
		}
	});

	it('returns a fresh mutable object per call (no singleton leak)', () => {
		const a = makeApiPath('SALE_Order');
		const b = makeApiPath('SALE_Order');
		a.getList.url = () => 'SALE/Order/DebtList';
		expect(b.getList.url()).toBe('SALE/Order');
	});
});
