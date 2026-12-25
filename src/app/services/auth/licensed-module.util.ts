/** Tenant management form codes that stay hidden when TENANT is not licensed. */
export const TENANT_MANAGEMENT_FORM_CODES = ['tenant', 'tenants', 'tenant-plans', 'subscription-plan'];

export function licensedModuleCodes(licensedModules: unknown): string[] | null {
	if (licensedModules == null) {
		return null;
	}
	if (!Array.isArray(licensedModules)) {
		return null;
	}
	return licensedModules
		.map((item) => {
			if (item == null) {
				return '';
			}
			if (typeof item === 'string') {
				return item;
			}
			const code = (item as { Code?: string; ModuleCode?: string }).ModuleCode || (item as { Code?: string }).Code;
			return code || '';
		})
		.filter((code) => !!code)
		.map((code) => code.toUpperCase());
}

/** Missing license payload keeps SYS_Form as-is. An explicit list without TENANT hides Tenant management. */
export function isTenantModuleLicensed(licensedModules: unknown): boolean {
	const codes = licensedModuleCodes(licensedModules);
	if (codes == null) {
		return true;
	}
	return codes.indexOf('TENANT') >= 0;
}

export function filterFormsByLicensedModules(forms: any[], licensedModules: unknown): any[] {
	if (!Array.isArray(forms)) {
		return forms;
	}
	if (isTenantModuleLicensed(licensedModules)) {
		return forms;
	}

	const dropIds = new Set<any>();
	for (const form of forms) {
		if (form && (TENANT_MANAGEMENT_FORM_CODES.indexOf(form.Code) >= 0 || form.Name === 'Tenant management')) {
			dropIds.add(form.Id);
		}
	}

	let added = true;
	while (added) {
		added = false;
		for (const form of forms) {
			if (form && dropIds.has(form.IDParent) && !dropIds.has(form.Id)) {
				dropIds.add(form.Id);
				added = true;
			}
		}
	}

	return forms.filter((form) => form && !dropIds.has(form.Id));
}
