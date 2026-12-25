import { isLocalTenantHostName, isValidTenantHostName, normalizeTenantHostName, tenantHostVerifyValue } from './tenant-host-name';

describe('tenant host name', () => {
	it('strips scheme, path, port and case', () => {
		expect(normalizeTenantHostName('HTTPS://Erp.Customer.COM:443/login')).toBe('erp.customer.com');
	});

	it('accepts localhost and dotted domains', () => {
		expect(isValidTenantHostName('localhost')).toBe(true);
		expect(isValidTenantHostName('shop.customer.com')).toBe(true);
		expect(isValidTenantHostName('nodot')).toBe(false);
		expect(isValidTenantHostName('bad_host.com')).toBe(false);
	});

	it('treats localhost names as local', () => {
		expect(isLocalTenantHostName('acme.localhost')).toBe(true);
		expect(isLocalTenantHostName('acme.com')).toBe(false);
	});

	it('builds the TXT value from the token', () => {
		expect(tenantHostVerifyValue('abc')).toBe('art-erp-verify=abc');
	});
});
