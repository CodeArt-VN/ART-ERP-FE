export function normalizeTenantHostName(raw: string): string {
	let value = (raw || '').trim().toLowerCase();
	if (value.startsWith('https://')) {
		value = value.slice(8);
	} else if (value.startsWith('http://')) {
		value = value.slice(7);
	}
	const slash = value.indexOf('/');
	if (slash >= 0) {
		value = value.slice(0, slash);
	}
	value = value.replace(/\.+$/, '');
	const colon = value.lastIndexOf(':');
	if (colon > 0 && value.indexOf(']') < 0) {
		value = value.slice(0, colon);
	}
	return value;
}

export function isValidTenantHostName(host: string): boolean {
	if (!host || host.length > 253) {
		return false;
	}
	if (host === 'localhost') {
		return true;
	}
	const labels = host.split('.');
	if (labels.length < 2) {
		return false;
	}
	return labels.every((label) => label.length > 0 && label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label));
}

export function isLocalTenantHostName(host: string): boolean {
	return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.localhost');
}

export function tenantHostVerifyValue(token: string): string {
	return token ? `art-erp-verify=${token}` : '';
}
