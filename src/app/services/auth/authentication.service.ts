import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, firstValueFrom, from, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Device } from '@capacitor/device';
import { Capacitor } from '@capacitor/core';
import { PushNotifications, Token } from '@capacitor/push-notifications';

import { CommonService } from '../core/common.service';
import { EnvService } from '../core/env.service';
import { AuthEndpoints } from '../static/auth-endpoints';
import { environment, dogF } from '../../../environments/environment';
import { EVENT_TYPE } from '../static/event-type';

import { AuthResult, TokenResponse, LoginCredentials, DeviceInfo, AuthState } from '../../interfaces/auth.interfaces';
import { UserContextService } from './user-context.service';
import { CacheManagementService } from '../core/cache-management.service';

@Injectable({
	providedIn: 'root',
})
export class AuthenticationService {
	/** setTimeout delay is a 32-bit signed int; larger values fire immediately (~1ms). */
	private static readonly MAX_SET_TIMEOUT_MS = 2_147_483_647 - 60_000;

	private authState$ = new BehaviorSubject<AuthState>({
		isAuthenticated: false,
		isLoading: false,
		user: undefined,
		token: undefined,
		error: undefined,
	});

	private tokenRefreshTimer?: any;
	private authMonitoringStarted = false;

	constructor(
		private userContextService: UserContextService,
		private commonService: CommonService,
		private env: EnvService,
		public cache: CacheManagementService,
		private router: Router
	) {
		this.cache.tracking().subscribe((tracking) => {
			if (!tracking || this.authMonitoringStarted) {
				return;
			}
			this.authMonitoringStarted = true;
			dogF && console.log('🔑 [AuthService] AuthenticationService constructor');
			void this.initializeAuthState();
			this.setupSessionMonitoring();
			this.setupMultiTabSync();
			this.setupEventListeners();
		});
	}

	/**
	 * Initialize authentication state on service creation
	 */
	private async initializeAuthState(): Promise<void> {
		const token = await this.getCurrentTokenFromStorage();
		if (token && this.validateToken(token.access_token)) {
			this.updateAuthState({
				isAuthenticated: true,
				token: token,
				isLoading: false,
			});
			this.setupTokenRefresh(token);
		} else if (token?.access_token) {
			dogF && console.warn('[AuthService] Stored token invalid or expired; clearing cache');
			await this.clearToken();
		}
	}

	/**
	 * Authenticate user with username and password
	 */
	async login(credentials: LoginCredentials): Promise<AuthResult> {
		dogF &&
			console.log('🔑 [AuthService] Starting login process...', {
				username: credentials.username,
				hasPassword: !!credentials.password,
			});

		try {
			this.updateAuthState({ isLoading: true, error: undefined });
			dogF && console.log('📍 [AuthService] Auth state updated to loading');

			// Get device information for mobile platforms
			dogF && console.log('📱 [AuthService] Getting device info...');
			const deviceInfo = await this.getDeviceInfo();
			dogF && console.log('📱 [AuthService] Device info:', deviceInfo);

			const loginData = {
				username: credentials.username,
				password: credentials.password,
			};

			dogF &&
				console.log('🌐 [AuthService] Calling login API...', {
					url: AuthEndpoints.token.url,
					method: 'Login',
				});

			const response = await firstValueFrom(
				this.commonService.connect('Login', AuthEndpoints.token.url, loginData).pipe(
					tap((response) => {
						dogF && console.log('✅ [AuthService] Login API response received:', response);
					}),
					catchError((error) => {
						dogF && console.error('❌ [AuthService] Login API error:', error);
						this.updateAuthState({
							isLoading: false,
							error: error.message || 'Login failed',
							isAuthenticated: false,
						});
						return throwError(() => error);
					})
				)
			);

			if (!response) {
				dogF && console.error('❌ [AuthService] No response from login API');
				throw new Error('Invalid login response');
			}

			dogF && console.log('🔄 [AuthService] Processing token response...');

			// Convert response to TokenResponse
			const tokenResponse = response as unknown as TokenResponse;
			dogF &&
				console.log('📝 [AuthService] Token response:', {
					hasAccessToken: !!tokenResponse?.access_token,
					hasRefreshToken: !!tokenResponse?.refresh_token,
					expiresIn: tokenResponse?.expires_in,
				});

			// Use the extracted processLoginResponse method
			dogF && console.log('✅ [AuthService] Login process completed successfully!');
			return await this.processLoginResponse(response);
		} catch (error) {
			dogF && console.error('🚨 [AuthService] Login failed with error:', error);

			const errorMessage = error?.message || 'Authentication failed';
			dogF && console.log('📝 [AuthService] Setting error state:', errorMessage);

			this.updateAuthState({
				isLoading: false,
				error: errorMessage,
				isAuthenticated: false,
			});

			throw error;
		}
	}

	/**
	 * Logout user and clear authentication state
	 */
	async logout(): Promise<void> {
		try {
			// Clear token refresh timer
			if (this.tokenRefreshTimer) {
				clearTimeout(this.tokenRefreshTimer);
				this.tokenRefreshTimer = undefined;
			}

			await this.clearToken();

			this.updateAuthState({
				isAuthenticated: false,
				isLoading: false,
				user: undefined,
				token: undefined,
				error: undefined,
			});

			await this.navigateToLoginPage();
		} catch (error) {
			dogF && console.error('Logout error:', error);
			this.updateAuthState({
				isAuthenticated: false,
				isLoading: false,
				user: undefined,
				token: undefined,
				error: 'Logout completed with warnings',
			});
			await this.navigateToLoginPage();
		}
	}

	/**
	 * Điều hướng về /login bằng UrlTree — dùng chung cho logout, LOGGED_OUT_REMOTE, v.v.
	 */
	async navigateToLoginPage(returnUrl?: string): Promise<void> {
		try {
			const path = this.router.url.split('?')[0].split('#')[0];
			if (path === '/login' || path.endsWith('/login')) {
				return;
			}
			const back = returnUrl ?? this.router.url;
			const loginTree = this.router.createUrlTree(['/login'], {
				queryParams: { returnUrl: back },
			});
			await this.router.navigateByUrl(loginTree, { replaceUrl: true });
		} catch (e) {
			dogF && console.error('[AuthService] navigateToLoginPage failed:', e);
		}
	}

	/**
	 * Refresh JWT token
	 */
	async refreshToken(): Promise<TokenResponse> {
		try {
			const currentToken = this.getCurrentToken();
			if (!currentToken) {
				throw new Error('No token available for refresh');
			}

			const tokenData = this.parseToken(currentToken);
			if (!tokenData?.refresh_token) {
				throw new Error('No refresh token available');
			}

			// Call refresh token endpoint (if available)
			// For now, using the existing token refresh mechanism
			const refreshData = {
				refresh_token: tokenData.refresh_token,
				grant_type: 'refresh_token',
			};

			const newToken = await firstValueFrom(
				this.commonService.connect('POST', AuthEndpoints.token.url, refreshData).pipe(
					catchError((error) => {
						dogF && console.error('Token refresh error:', error);
						return from(
							(async () => {
								await this.logout();
								this.env.publishEvent({ Code: EVENT_TYPE.USER.SESSION_EXPIRED, data: error });
								throw error;
							})()
						);
					})
				)
			);

			if (newToken) {
				const tokenResponse = newToken as unknown as TokenResponse;
				await this.setToken(tokenResponse);
				this.setupTokenRefresh(tokenResponse);

				this.updateAuthState({
					token: tokenResponse,
					lastActivity: new Date(),
				});

				return tokenResponse;
			}

			throw new Error('Token refresh failed');
		} catch (error) {
			dogF && console.error('Token refresh error:', error);
			await this.logout();
			this.env.publishEvent({ Code: EVENT_TYPE.USER.SESSION_EXPIRED, data: error });
			throw error;
		}
	}

	/**
	 * Validate JWT / token string (exp, legacy .expires, or opaque token without claims).
	 */
	validateToken(token: string): boolean {
		if (!token || token === 'no token') {
			return false;
		}
		try {
			const payload = this.parseToken(token);
			if (!payload || typeof payload !== 'object') {
				return true;
			}
			// JWT exp only when payload looks like a real JWT claim set (not opaque token object)
			if (typeof payload.exp === 'number' && (payload.iat != null || payload.sub != null || payload.iss != null)) {
				const skewSec = 60;
				return payload.exp > Date.now() / 1000 + skewSec;
			}
			if (payload.expires_in && payload._issuedAt) {
				return payload._issuedAt + payload.expires_in * 1000 > Date.now() + 60_000;
			}
			if (payload['.expires']) {
				const expires = new Date(payload['.expires']);
				return expires.getTime() > Date.now() + 60_000;
			}
			return true;
		} catch (error) {
			dogF && console.error('Token validation error:', error);
			return false;
		}
	}

	/**
	 * Get authentication headers for API requests
	 */
	getAuthHeaders(): HttpHeaders {
		const token = this.getCurrentToken();

		let headers = new HttpHeaders({
			'Content-Type': 'application/json',
			'Data-type': 'json',
			'App-Version': environment.appVersion,
		});

		if (token && token !== 'no token') {
			headers = headers.set('Authorization', `Bearer ${token}`);
		}

		return headers;
	}

	/**
	 * Check if user is authenticated
	 */
	isAuthenticated(): boolean {
		const token = this.getCurrentToken();
		return token ? this.validateToken(token) : false;
	}

	/**
	 * Get current JWT token
	 */
	getCurrentToken(): string | null {
		try {
			const tokenData = this.cache.app.token;
			if (tokenData && tokenData.access_token && tokenData.access_token !== 'no token') {
				return tokenData.access_token;
			}
			return null;
		} catch (error) {
			dogF && console.error('Error getting current token:', error);
			return null;
		}
	}

	/**
	 * Get authentication state observable
	 */
	getAuthState(): Observable<AuthState> {
		return this.authState$.asObservable();
	}

	// ===== PRIVATE HELPER METHODS =====

	/**
	 * Get current token from storage
	 */
	private async getCurrentTokenFromStorage(): Promise<TokenResponse | null> {
		try {
			const token = this.cache.app.token;
			dogF && console.log('🔑 [AuthService] Get current token from storage');
			if (token && token.access_token && token.access_token !== 'no token') {
				return token;
			}

			return null;
		} catch (error) {
			dogF && console.error('Error getting token from storage:', error);
			return null;
		}
	}

	/**
	 * Clear stored token
	 */
	private async clearToken(): Promise<void> {
		try {
			this.cache.app.token = null;
			await this.cache.remove('Token', 'auto', null);
			await this.cache.remove(`UserProfile(${this.cache.app.userId})`, 'auto', null);
			this.cache.app.userProfile = null;
			await this.cache.removeRoot('UserId');
			this.cache.app.userId = null;

			await this.userContextService.clearUserContext();
		} catch (error) {
			dogF && console.error('Error clearing token:', error);
		}
	}

	/**
	 * Parse JWT token to get payload
	 */
	private parseToken(token: string): any {
		try {
			if (!token || token === 'no token') {
				return null;
			}

			// For JWT tokens, decode the payload
			const parts = token.split('.');
			if (parts.length === 3) {
				try {
					const decoded = atob(parts[1]);
					const claims = JSON.parse(decoded);
					if (typeof claims === 'object' && claims !== null) {
						return claims;
					}
				} catch {
					// Opaque token that happens to contain dots — use stored token metadata
				}
			}

			// For custom token format, return the token itself
			return this.cache.app.token;
		} catch (error) {
			dogF && console.error('Error parsing token:', error);
			return null;
		}
	}

	/**
	 * Setup automatic token refresh (only when refresh_token exists).
	 * Long expires_in (e.g. 31535999) must be chunked: delay > 2^31-1 ms makes setTimeout fire immediately.
	 */
	private setupTokenRefresh(token: TokenResponse): void {
		if (this.tokenRefreshTimer) {
			clearTimeout(this.tokenRefreshTimer);
			this.tokenRefreshTimer = undefined;
		}

		if (!token.refresh_token) {
			dogF && console.log('[AuthService] No refresh_token; skip scheduled token refresh');
			return;
		}

		const expiresInSec = token.expires_in;
		if (!expiresInSec || expiresInSec <= 300) {
			return;
		}

		const refreshAtMs = Date.now() + (expiresInSec - 300) * 1000;
		this.scheduleTokenRefreshAt(refreshAtMs);
	}

	private scheduleTokenRefreshAt(refreshAtMs: number): void {
		const delay = refreshAtMs - Date.now();
		if (delay <= 0) {
			void this.runTokenRefreshOrReschedule(refreshAtMs);
			return;
		}
		const wait = Math.min(delay, AuthenticationService.MAX_SET_TIMEOUT_MS);
		this.tokenRefreshTimer = setTimeout(() => {
			void this.runTokenRefreshOrReschedule(refreshAtMs);
		}, wait);
	}

	private async runTokenRefreshOrReschedule(refreshAtMs: number): Promise<void> {
		if (Date.now() < refreshAtMs - 60_000) {
			this.scheduleTokenRefreshAt(refreshAtMs);
			return;
		}
		try {
			await this.refreshToken();
		} catch (error) {
			dogF && console.error('Automatic token refresh failed:', error);
			await this.logout();
		}
	}

	/**
	 * Update authentication state
	 */
	private updateAuthState(updates: Partial<AuthState>): void {
		const currentState = this.authState$.value;
		this.authState$.next({
			...currentState,
			...updates,
		});
	}

	/**
	 * Get device information for mobile platforms
	 */
	private async getDeviceInfo(): Promise<DeviceInfo | null> {
		try {
			if (!Capacitor.isPluginAvailable('Device')) {
				dogF && console.warn('Device plugin not available');
				return null;
			}

			const info = await Device.getInfo();
			const uid = await Device.getId();
			const notifyToken = this.env.NotifyToken;

			return {
				Code: uid.identifier,
				Name: info.name,
				Model: info.model,
				Platform: info.platform,
				OperatingSystem: info.operatingSystem,
				OsVersion: info.osVersion,
				Manufacturer: info.manufacturer,
				IsVirtual: info.isVirtual,
				WebViewVersion: info.webViewVersion,
				NotifyToken: notifyToken,
				IDUser: null, // Will be set after login
			};
		} catch (error) {
			dogF && console.error('Error getting device info:', error);
			return null;
		}
	}

	/**
	 * Register device for push notifications
	 */
	private async registerDevice(deviceInfo: DeviceInfo): Promise<void> {
		try {
			if (!this.env.user?.Id) {
				return;
			}

			deviceInfo.IDUser = this.env.user.Id;
			const platform = Capacitor.getPlatform();

			if (['mobile', 'tablet', 'ios', 'android'].includes(platform)) {
				await PushNotifications.register();

				PushNotifications.addListener('registration', (token: Token) => {
					this.cache.set('NotifyToken', token.value);
					deviceInfo.NotifyToken = token.value;
				});
			}

			// Register device with server (assuming userDeviceProvider exists)
			// This would be handled by the facade or another service
		} catch (error) {
			dogF && console.error('Device registration error:', error);
		}
	}

	/**
	 * Setup session monitoring for automatic logout
	 */
	private setupSessionMonitoring(): void {
		const sessionTimeout = this.getSessionTimeout();

		if (sessionTimeout == 0) return;

		setInterval(() => {
			void (async () => {
				if (!this.isAuthenticated()) {
					return;
				}
				const lastActivity = this.getLastActivity();

				if (Date.now() - lastActivity > sessionTimeout) {
					this.env.publishEvent({ Code: EVENT_TYPE.USER.SESSION_EXPIRED });
					await this.logout();
				}
			})();
		}, 60000);
	}

	/**
	 * Setup multi-tab synchronization
	 */
	private setupMultiTabSync(): void {
		// Listen for storage changes (multi-tab sync)
		if (typeof window !== 'undefined') {
			window.addEventListener('storage', (event) => {
				if (event.key === 'Token' || event.key === 'UserProfile') {
					this.env.publishEvent({
						Code: EVENT_TYPE.USER.STATE_CHANGED_REMOTE,
						data: { key: event.key, newValue: event.newValue, oldValue: event.oldValue },
					});
				}
			});
		}
	}

	/**
	 * Setup event listeners for authentication events
	 */
	private setupEventListeners(): void {
		try {
			// Subscribe to logout request events
			this.env.getEvents().subscribe((event) => {
				if (event.Code === EVENT_TYPE.USER.LOGOUT_REQUESTED) {
					dogF && console.log('🚪 [AuthService] Received logout request event');
					this.logout();
				}
			});

			dogF && console.log('✅ [AuthService] Event listeners setup completed');
		} catch (error) {
			dogF && console.error('❌ [AuthService] Failed to setup event listeners:', error);
		}
	}

	/**
	 * Server-side session check. Does not logout on transport errors.
	 */
	private async validateTokenWithServer(): Promise<'ok' | 'unauthorized' | 'invalid_session' | 'skipped'> {
		const token = this.getCurrentToken();
		if (!token) {
			return 'skipped';
		}
		try {
			const response = await firstValueFrom(this.commonService.connect('GET', AuthEndpoints.validateToken?.url || environment.appDomain + 'api/JOBS/Ping', { token }));
			// Ping / empty 200 is OK; only explicit { valid: false } invalidates session
			if (response == null) {
				return 'ok';
			}
			const r = response as { valid?: boolean };
			if (typeof r.valid === 'boolean') {
				return r.valid ? 'ok' : 'invalid_session';
			}
			return 'ok';
		} catch (error: any) {
			if (error?.status === 401) {
				return 'unauthorized';
			}
			dogF && console.error('Token validation with tenant failed:', error);
			return 'skipped';
		}
	}

	/**
	 * Get last activity timestamp
	 */
	private getLastActivity(): number {
		const state = this.authState$.value;
		return state.lastActivity ? state.lastActivity.getTime() : Date.now();
	}

	/**
	 * Get session timeout in milliseconds (default: 8 hours)
	 */
	private getSessionTimeout(): number {
		return environment.sessionTimeout * 60 * 1000; // 8 hours in milliseconds
	}

	/**
	 * Handle authentication errors with proper event publishing
	 */
	private handleAuthError(error: any, context: string): void {
		const errorEvent = {
			Code: EVENT_TYPE.USER.AUTH_ERROR,
			data: {
				error,
				context,
				timestamp: new Date(),
				userId: this.env.user?.Id,
			},
		};

		this.env.publishEvent(errorEvent);

		// Specific error handling
		if (error.status === 401) {
			this.env.publishEvent({ Code: EVENT_TYPE.USER.SESSION_EXPIRED });
			void this.logout();
		} else if (error.status === 403) {
			this.env.publishEvent({ Code: EVENT_TYPE.USER.ACCESS_DENIED });
		} else if (error.status === 429) {
			this.env.publishEvent({ Code: EVENT_TYPE.USER.RATE_LIMITED });
		}
	}

	/**
	 * Login with MFA support
	 */
	async loginWithMFA(credentials: LoginCredentials, mfaCode: string): Promise<AuthResult> {
		try {
			// First step: get MFA challenge
			const mfaChallenge = await this.getMFAChallenge(credentials);

			// Second step: verify MFA code
			const authResult = await this.verifyMFACode(mfaChallenge, mfaCode);

			if (authResult.requiresMfa) {
				this.env.publishEvent({ Code: EVENT_TYPE.USER.MFA_REQUIRED, data: mfaChallenge });
			}

			return authResult;
		} catch (error) {
			this.handleAuthError(error, 'mfa_login');
			throw error;
		}
	}

	/** Account/ForgotPassword — AuthEndpoints, not GenCode CRUD. */
	forgotPassword(email: string): Promise<any> {
		return firstValueFrom(
			this.commonService.connect(AuthEndpoints.forgotPassword.method, AuthEndpoints.forgotPassword.url, { Email: email })
		);
	}

	/** Account/Register — AuthEndpoints, not GenCode CRUD. */
	registerAccount(data: {
		Email: string;
		Password: string;
		ConfirmPassword: string;
		FullName: string;
		PhoneNumber: string;
	}): Promise<any> {
		return firstValueFrom(this.commonService.connect(AuthEndpoints.register.method, AuthEndpoints.register.url, data));
	}

	/**
	 * Get MFA challenge
	 */
	private async getMFAChallenge(credentials: LoginCredentials): Promise<any> {
		try {
			return await firstValueFrom(this.commonService.connect('POST', AuthEndpoints.mfaChallenge?.url || 'auth/mfa/challenge', credentials));
		} catch (error) {
			dogF && console.error('Error getting MFA challenge:', error);
			throw error;
		}
	}

	/**
	 * Verify MFA code
	 */
	private async verifyMFACode(mfaChallenge: any, mfaCode: string): Promise<AuthResult> {
		try {
			const response = await firstValueFrom(
				this.commonService.connect('POST', AuthEndpoints.mfaVerify?.url || 'auth/mfa/verify', {
					challengeId: mfaChallenge.id,
					code: mfaCode,
				})
			);

			if ((response as any).requiresMFA) {
				return { success: false, requiresMfa: true, error: 'MFA required' };
			}

			// Process successful MFA verification
			return this.processLoginResponse(response);
		} catch (error) {
			dogF && console.error('Error verifying MFA code:', error);
			throw error;
		}
	}

	/**
	 * Process login response (extracted from login method)
	 */
	private async processLoginResponse(response: any): Promise<AuthResult> {
		if (!response || !response.access_token) {
			throw new Error('Invalid login response');
		}

		const tokenResponse = response as unknown as TokenResponse;

		// Store token securely
		await this.setToken(tokenResponse);

		// Setup token refresh
		this.setupTokenRefresh(tokenResponse);

		// Get device info and register if mobile
		const deviceInfo = await this.getDeviceInfo();
		if (deviceInfo) {
			await this.registerDevice(deviceInfo);
		}

		const authResult: AuthResult = {
			success: true,
			token: tokenResponse,
			user: this.env.user,
		};

		this.updateAuthState({
			isAuthenticated: true,
			isLoading: false,
			token: tokenResponse,
			error: undefined,
			lastActivity: new Date(),
		});

		return authResult;
	}

	/**
	 * Set token in storage and global data
	 * Migrated from AccountService.setToken()
	 */
	async setToken(token: any): Promise<void> {
		dogF &&
			console.log('🔐 [AuthenticationService] Setting token:', {
				hasToken: !!token,
				tokenType: token?.token_type,
			});

		try {
			if (token != null) {
				const stored = { ...token, _issuedAt: token._issuedAt ?? Date.now() };
				this.cache.app.token = stored;
				await this.cache.set('Token', this.cache.app.token, { timeToLive: 365 * 24 * 60, enable: true }, 'auto', null);
				dogF && console.log('✅ [AuthenticationService] Token saved to storage');
			} else {
				this.clearToken();
			}
		} catch (error) {
			dogF && console.error('❌ [AuthenticationService] Error setting token:', error);
			throw error;
		}
	}
}
