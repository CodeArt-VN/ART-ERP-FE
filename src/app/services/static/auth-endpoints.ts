/**
 * Auth / Account endpoints that are not MODULE_Resource GenCode CRUD.
 * Prefer this over legacy ACCOUNT maps for login/register/token flows.
 */
export const AuthEndpoints = {
	register: { method: 'POST', url: 'Account/Register' },
	registerFB: { method: 'POST', url: 'Account/RegisterExternal' },
	token: { method: 'POST', url: 'token' },
	forgotPassword: { method: 'POST', url: 'Account/ForgotPassword' },
	getUserData: { method: 'GET', url: 'Account/UserInfo' },
	postUserData: { method: 'POST', url: '' },
	getExternalLogins: {
		method: 'GET',
		url: 'Account/ExternalLogins?returnUrl=/BOOKING/login&generateState=true',
	},
	getObtainLocalAccessToken: { method: 'GET', url: 'Account/ObtainLocalAccessToken' },
	validateToken: { method: 'GET', url: '' },
	mfaChallenge: { method: 'POST', url: 'auth/mfa/challenge' },
	mfaVerify: { method: 'POST', url: 'auth/mfa/verify' },
} as const;
