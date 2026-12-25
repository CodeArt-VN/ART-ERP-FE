import { filterFormsByLicensedModules, isTenantModuleLicensed } from './licensed-module.util';

describe('licensed-module.util', () => {
	const forms = [
		{ Id: 1, Code: 'wms', Name: 'WMS', Type: 10, IDParent: null },
		{ Id: 10, Code: 'zone', Name: 'Zone', Type: 1, IDParent: 1 },
		{ Id: 14268, Code: 'tenant', Name: 'Tenant management', Type: 10, IDParent: null },
		{ Id: 14269, Code: 'tenants', Name: 'Tenants', Type: 11, IDParent: 14268 },
		{ Id: 14271, Code: 'tenant', Name: 'Tenants', Type: 1, IDParent: 14269 },
		{ Id: 14273, Code: 'canAdd', Name: 'Add', Type: 3, IDParent: 14271 },
		{ Id: 14272, Code: 'subscription-plan', Name: 'Service plans', Type: 1, IDParent: 14270 },
		{ Id: 14270, Code: 'tenant-plans', Name: 'Plans', Type: 11, IDParent: 14268 },
	];

	it('keeps Tenant management when license payload is missing', () => {
		expect(isTenantModuleLicensed(null)).toBe(true);
		expect(filterFormsByLicensedModules(forms, undefined).some((f) => f.Id === 14268)).toBe(true);
	});

	it('keeps Tenant management when TENANT is licensed', () => {
		const next = filterFormsByLicensedModules(forms, ['CRM', 'TENANT']);
		expect(next.some((f) => f.Code === 'subscription-plan')).toBe(true);
		expect(next.some((f) => f.Code === 'zone')).toBe(true);
	});

	it('hides Tenant management forms when TENANT is not licensed', () => {
		const next = filterFormsByLicensedModules(forms, ['CRM', 'SALE', 'WMS']);
		expect(next.map((f) => f.Id)).toEqual([1, 10]);
	});
});
