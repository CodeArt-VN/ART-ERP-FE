/**
 * Build standard MODULE/Resource CRUD + approval API path map from resourceKey (MODULE_Resource).
 */

/** resourceKeys whose submitForApproval posts to …/Submit instead of …/SubmitForApproval */
export const SUBMIT_PATH_EXCEPTIONS = new Set<string>([
	'HRM_StaffOvertimeRequest',
	'HRM_StaffTimeOffRequest',
	'HRM_StaffPayroll',
	'HRM_TimesheetCycle',
	'HRM_StaffPolEmployeeDecision',
]);

export function resourceKeyToPath(resourceKey: string): string {
	return resourceKey.split('_').join('/');
}

function endpoint(method: string, url: string | ((id?: any) => string)) {
	return {
		method,
		url: typeof url === 'function' ? url : () => url,
	};
}

/**
 * @param resourceKey e.g. BANK_IncomingPayment
 * @returns mutable apiPath object compatible with CommonService / providerService
 */
export function makeApiPath(resourceKey: string): any {
	const apiPath = resourceKeyToPath(resourceKey);
	const submitSuffix = SUBMIT_PATH_EXCEPTIONS.has(resourceKey) ? 'Submit' : 'SubmitForApproval';

	return {
		getSearchList: endpoint('GET', apiPath + '/Search'),
		getList: endpoint('GET', apiPath),
		getExport: endpoint('DOWNLOAD', apiPath + '/Export'),
		postImport: endpoint('UPLOAD', apiPath + '/Import'),
		getItem: endpoint('GET', (id) => apiPath + '/' + id),
		putItem: endpoint('PUT', (id) => apiPath + '/' + id),
		disableItem: endpoint('PUT', (id) => apiPath + '/Disable/' + id),
		enableItem: endpoint('PUT', (id) => apiPath + '/Enable/' + id),
		postItem: endpoint('POST', apiPath),
		changeBranch: endpoint('POST', apiPath + '/ChangeBranch'),
		delItem: endpoint('DELETE', (id) => apiPath + '/' + id),
		approve: endpoint('POST', apiPath + '/Approve'),
		submitForApproval: endpoint('POST', apiPath + '/' + submitSuffix),
		disapprove: endpoint('POST', apiPath + '/Disapprove'),
		cancel: endpoint('POST', apiPath + '/Cancel'),
	};
}
