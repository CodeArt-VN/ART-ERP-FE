/**
 * Non–MODULE_Resource endpoint maps used by custom providers (not GenCode CRUD).
 * Prefer relative paths; CommonService.connect prefixes api domain.
 */

export const ACCOUNT_ApplicationUserAPI = {
	getList: { method: 'GET', url: () => 'Account/ApplicationUsers' },
	getItem: { method: 'GET', url: (id) => 'Account/ApplicationUsers/' + id },
	putItem: { method: 'PUT', url: (id) => 'Account/ApplicationUsers/' + id },
	postItem: { method: 'POST', url: () => 'Account/ApplicationUsers' },
	delItem: { method: 'DELETE', url: (id) => 'Account/ApplicationUsers/' + id },
	postChangePassword: { method: 'POST', url: () => 'Account/ChangePassword' },
	postSetPassword: { method: 'POST', url: () => 'Account/SetPassword' },
};

export const POS_ForCustomerAPI = {
	getSearchList: { method: 'GET', url: () => 'POS/ForCustomer/Search' },
	getList: { method: 'GET', url: () => 'POS/ForCustomer' },
	getItem: { method: 'GET', url: (id) => 'POS/ForCustomer/' + id },
	putItem: { method: 'PUT', url: (id) => 'POS/ForCustomer/' + id },
	postItem: { method: 'POST', url: () => 'POS/ForCustomer' },
};

export const FILE_ImportAPI = {
	NhanSu: { method: 'GET', url: () => 'CUS/FILE/NhanSu' },
};
