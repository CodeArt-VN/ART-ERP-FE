import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';

const URL_KEY = 'TenantManagementUrl';
const CLIENT_KEY = 'TenantManagementClientKey';
const ACCESS_KEY = 'TenantManagementAccessToken';
const REFRESH_KEY = 'TenantManagementRefreshToken';

export function joinTenantManagementUrl(base: string, path: string): string {
	const root = (base || '').replace(/\/+$/, '');
	const suffix = (path || '').replace(/^\/+/, '');
	return `${root}/${suffix}`;
}

export function mapTenantListQuery(query: any = {}) {
	return {
		Keyword: query?.Keyword || query?.Code || query?.Name || undefined,
		Status: query?.Status,
		Plan: query?.PlanCode || query?.Plan,
	};
}

function includesText(value: any, filter: any): boolean {
	if (filter == null || filter === '') {
		return true;
	}
	return String(value ?? '')
		.toLowerCase()
		.includes(String(filter).toLowerCase());
}

export function tenantRowMatchesQuery(row: any, query: any = {}): boolean {
	if (!row) {
		return false;
	}
	if (query.Id != null && query.Id !== '' && String(row.Id) !== String(query.Id)) {
		return false;
	}
	if (!includesText(row.Code, query.Code) || !includesText(row.Name, query.Name)) {
		return false;
	}
	if (query.Keyword && !includesText(row.Code, query.Keyword) && !includesText(row.Name, query.Keyword)) {
		return false;
	}
	if (query.Status != null && query.Status !== '' && String(row.Status) !== String(query.Status)) {
		return false;
	}
	const plan = query.PlanCode || query.Plan;
	if (plan && String(row.PlanCode) !== String(plan)) {
		return false;
	}
	if (!includesText(row.SeatCount, query.SeatCount) || !includesText(row.ActiveUserCount, query.ActiveUserCount) || !includesText(row.DatabaseName, query.DatabaseName)) {
		return false;
	}
	return true;
}

@Injectable({ providedIn: 'root' })
export class TenantManagementService {
	constructor(private http: HttpClient) {}

	getBaseUrl(): string {
		return (localStorage.getItem(URL_KEY) || environment.tenantManagementUrl || '').trim();
	}

	getClientKey(): string {
		return (localStorage.getItem(CLIENT_KEY) || '').trim();
	}

	hasClientKey(): boolean {
		return !!this.getClientKey();
	}

	hasAccessToken(): boolean {
		return !!localStorage.getItem(ACCESS_KEY);
	}

	saveConfig(url: string, clientKey: string) {
		localStorage.setItem(URL_KEY, (url || '').trim());
		localStorage.setItem(CLIENT_KEY, (clientKey || '').trim());
		this.clearTokens();
	}

	clearTokens() {
		localStorage.removeItem(ACCESS_KEY);
		localStorage.removeItem(REFRESH_KEY);
	}

	async grantWithClientKey(clientKey?: string): Promise<boolean> {
		const key = (clientKey || this.getClientKey()).trim();
		if (!key) {
			return false;
		}
		try {
			const token = await firstValueFrom(
				this.http.post<any>(joinTenantManagementUrl(this.getBaseUrl(), 'api/v1/auth/token'), {
					grant_type: 'client_key',
					client_key: key,
				})
			);
			this.storeTokens(token);
			localStorage.setItem(CLIENT_KEY, key);
			return true;
		} catch {
			this.clearTokens();
			return false;
		}
	}

	async ensureSession(): Promise<boolean> {
		if (this.hasAccessToken()) {
			return true;
		}
		const refresh = localStorage.getItem(REFRESH_KEY);
		if (refresh) {
			const ok = await this.refreshTokens(refresh);
			if (ok) {
				return true;
			}
		}
		if (this.hasClientKey()) {
			return this.grantWithClientKey();
		}
		return false;
	}

	listTenants(query: any = {}) {
		return this.get('api/v1/TENANT/Tenant', query);
	}

	getTenant(id: number) {
		return this.get(`api/v1/TENANT/Tenant/${id}`);
	}

	saveTenant(item: any) {
		if (item?.Id) {
			return this.put(`api/v1/TENANT/Tenant/${item.Id}`, item);
		}
		return this.post('api/v1/TENANT/Tenant', item);
	}

	suspendTenant(id: number) {
		return this.post(`api/v1/TENANT/Tenant/${id}/Suspend`, {});
	}

	addTenantHost(id: number, hostName: string, isPrimary = false) {
		return this.post(`api/v1/TENANT/Tenant/${id}/Host`, { HostName: hostName, IsPrimary: isPrimary });
	}

	setPrimaryTenantHost(id: number, hostId: number) {
		return this.post(`api/v1/TENANT/Tenant/${id}/Host/${hostId}/Primary`, {});
	}

	verifyTenantHost(id: number, hostId: number) {
		return this.post(`api/v1/TENANT/Tenant/${id}/Host/${hostId}/Verify`, {});
	}

	removeTenantHost(id: number, hostId: number) {
		return this.post(`api/v1/TENANT/Tenant/${id}/Host/${hostId}/Remove`, {});
	}

	saveTenantModules(id: number, modules: any[]) {
		return this.put(`api/v1/TENANT/Tenant/${id}/Modules`, modules);
	}

	listClientKeys(id: number) {
		return this.get(`api/v1/TENANT/Tenant/${id}/ClientKey`);
	}

	issueClientKey(id: number, name: string) {
		return this.post(`api/v1/TENANT/Tenant/${id}/ClientKey`, { Name: name });
	}

	revokeClientKey(id: number, keyId: number) {
		return this.post(`api/v1/TENANT/Tenant/${id}/ClientKey/${keyId}/Revoke`, {});
	}

	rotateClientKey(id: number, keyId: number) {
		return this.post(`api/v1/TENANT/Tenant/${id}/ClientKey/${keyId}/Rotate`, {});
	}

	listPlans() {
		return this.get('api/v1/TENANT/SubscriptionPlan');
	}

	getPlan(id: number) {
		return this.get(`api/v1/TENANT/SubscriptionPlan/${id}`);
	}

	savePlan(item: any) {
		if (item?.Id) {
			return this.put(`api/v1/TENANT/SubscriptionPlan/${item.Id}`, item);
		}
		return this.post('api/v1/TENANT/SubscriptionPlan', item);
	}

	savePlanModules(id: number, moduleIds: number[]) {
		return this.put(`api/v1/TENANT/SubscriptionPlan/${id}/Modules`, moduleIds);
	}

	savePlanLimits(id: number, limits: any[]) {
		return this.put(`api/v1/TENANT/SubscriptionPlan/${id}/Limits`, limits);
	}

	private async refreshTokens(refreshToken: string): Promise<boolean> {
		try {
			const token = await firstValueFrom(
				this.http.post<any>(joinTenantManagementUrl(this.getBaseUrl(), 'api/v1/auth/token'), {
					grant_type: 'refresh_token',
					refresh_token: refreshToken,
				})
			);
			this.storeTokens(token);
			return true;
		} catch {
			this.clearTokens();
			return false;
		}
	}

	private storeTokens(token: any) {
		if (token?.access_token) {
			localStorage.setItem(ACCESS_KEY, token.access_token);
		}
		if (token?.refresh_token) {
			localStorage.setItem(REFRESH_KEY, token.refresh_token);
		}
	}

	private authHeaders(): HttpHeaders {
		const access = localStorage.getItem(ACCESS_KEY) || '';
		return new HttpHeaders({
			Authorization: `Bearer ${access}`,
			'Content-Type': 'application/json',
		});
	}

	private async get(path: string, query?: any) {
		await this.ensureSession();
		const url = joinTenantManagementUrl(this.getBaseUrl(), path);
		return firstValueFrom(this.http.get(url, { headers: this.authHeaders(), params: this.toParams(query) }));
	}

	private async post(path: string, body: any) {
		await this.ensureSession();
		const url = joinTenantManagementUrl(this.getBaseUrl(), path);
		return firstValueFrom(this.http.post(url, body, { headers: this.authHeaders() }));
	}

	private async put(path: string, body: any) {
		await this.ensureSession();
		const url = joinTenantManagementUrl(this.getBaseUrl(), path);
		return firstValueFrom(this.http.put(url, body, { headers: this.authHeaders() }));
	}

	private toParams(query: any) {
		const params: any = {};
		if (!query) {
			return params;
		}
		Object.keys(query).forEach((key) => {
			if (query[key] !== undefined && query[key] !== null && query[key] !== '') {
				params[key] = query[key];
			}
		});
		return params;
	}
}

@Injectable({ providedIn: 'root' })
export class TenantProvider {
	constructor(private api: TenantManagementService) {}

	read(query: any) {
		return this.api.listTenants(mapTenantListQuery(query)).then((rows: any) => {
			const data = (Array.isArray(rows) ? rows : rows?.data || []).filter((row: any) => tenantRowMatchesQuery(row, query));
			return { data };
		});
	}

	getAnItem(id: number) {
		return this.api.getTenant(id);
	}

	save(item: any) {
		return this.api.saveTenant(item);
	}
}

@Injectable({ providedIn: 'root' })
export class SubscriptionPlanProvider {
	constructor(private api: TenantManagementService) {}

	read() {
		return this.api.listPlans().then((rows: any) => ({ data: Array.isArray(rows) ? rows : rows?.data || [] }));
	}

	getAnItem(id: number) {
		return this.api.getPlan(id);
	}

	save(item: any) {
		return this.api.savePlan(item);
	}
}
