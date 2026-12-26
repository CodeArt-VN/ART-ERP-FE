import { joinTenantManagementUrl, mapTenantListQuery, tenantRowMatchesQuery } from './.services/tenant-management.service';

describe('joinTenantManagementUrl', () => {
	it('joins base URL and token path without duplicate slashes', () => {
		expect(joinTenantManagementUrl('http://127.0.0.1:5081/', '/api/v1/auth/token')).toBe('http://127.0.0.1:5081/api/v1/auth/token');
	});
});

describe('tenant list filters', () => {
	const sandbox = { Id: 2, Code: 'SANDBOX', Name: 'ART ERP Sandbox', Status: 1, PlanCode: 'STARTER', SeatCount: 10, ActiveUserCount: 0, DatabaseName: 'ART_ERP_SANDBOX' };
	const suspended = { ...sandbox, Id: 3, Code: 'HOLD', Status: 2, PlanCode: 'ENTERPRISE' };

	it('maps column filters to TenantManagement query params', () => {
		expect(mapTenantListQuery({ Code: 'SANDBOX', Status: 2, PlanCode: 'STARTER' })).toEqual({
			Keyword: 'SANDBOX',
			Status: 2,
			Plan: 'STARTER',
		});
	});

	it('keeps only rows matching status and plan', () => {
		expect(tenantRowMatchesQuery(sandbox, { Status: 1, PlanCode: 'STARTER' })).toBe(true);
		expect(tenantRowMatchesQuery(sandbox, { Status: 2 })).toBe(false);
		expect(tenantRowMatchesQuery(suspended, { PlanCode: 'STARTER' })).toBe(false);
	});
});
