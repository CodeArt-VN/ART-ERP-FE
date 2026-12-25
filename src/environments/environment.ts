export let environment = {
	production: false,
	appVersion: '9dev',
	appLocation: '/',
	versionLocation: '',
	appServers: [
		{ Code: 'https://in.appcenter.vn/', Name: 'Main server', Color: 'success', Icon: 'rocket' },
		{ Code: 'https://artlogistics.vn/', Name: 'Main server', Color: 'success', Icon: 'rocket' },
		{ Code: 'https://vnetwork.appcenter.vn/', Name: 'VNetwork server', Color: 'success', Icon: 'rocket' },
		{ Code: 'https://demo1.appcenter.vn/', Name: 'Demo server 1', Color: 'danger', Icon: 'airplane' },
		{ Code: 'https://demo2.appcenter.vn/', Name: 'Demo server 2', Color: 'danger', Icon: 'airplane' },
		{ Code: 'https://adora.appcenter.vn/', Name: 'Adora server', Color: 'success', Icon: 'rocket' },

		{ Code: 'https://local.appcenter.vn:54009/', Name: 'Code server', Color: 'primary', Icon: 'code-slash-outline' },
		{ Code: 'http://10.211.55.6:54009/', Name: 'Local server', Color: 'primary', Icon: 'home' },
		{ Code: 'http://192.168.1.99:54009/', Name: 'Local server (bridged)', Color: 'primary', Icon: 'home' },

		{ Code: 'http://10.211.55.6:54010/', Name: 'Local server', Color: 'primary', Icon: 'home' },
		{ Code: 'http://192.168.1.99:54010/', Name: 'Local server (bridged)', Color: 'primary', Icon: 'home' },

		{ Code: 'http://127.0.0.1:5100/', Name: 'Gateway server', Color: 'primary', Icon: 'home' },
		
		
	],
	appDomain: 'http://127.0.0.1:5100/',
	staffAvatarsServer: 'https://in.appcenter.vn/Uploads/HRM/Staffs/Avatars/',
	posImagesServer: 'https://in.appcenter.vn/',
	apiVersion: 'api/v1/',
	tenantManagementUrl: 'http://127.0.0.1:5081/',
	showScrollbar: navigator.appVersion.indexOf('Win') > -1 || true,
	// signalRServiceDomain: 'https://localhost:5001/'
	signalRServiceDomain: 'https://signalrservice.appcenter.vn/',
	appStoreURL: 'http://itunes.apple.com/lb/app/ART-ERP/id1540404648?mt=8',
	playStoreURL: 'https://play.google.com/store/apps/details?id=vn.codeart.erp&hl=vn',
	loginEmail: '@codeart.vn',

	// NEW: Cache keys to clear on version updates
	cacheKeysToClearOnNewVersion: [
		'Cache_[SYS_Status]*',
		'Cache_[SYS_Type]*',
	],

	// NEW: Cache keys to clear on server changes  
	cacheKeysToClearOnTenantSwitched: [
		// 'tempCache/*'         // Clear temp server-specific cache
	],

	// NEW: Language loading strategy
	languageStrategy: {
		networkFirst: true,     // Try server URL first for web platform
		fallbackToAssets: true, // Ultimate fallback to assets folder
		cacheTimeout: 86400000, // 24 hours cache timeout (1 day)
		retryAttempts: 3,       // Number of retry attempts
		retryDelay: 1000       // Delay between retries (ms)
	},

	// NEW: Migration system settings
	migrationSettings: {
		forceVersion: null,     // Force specific version behavior (for testing)
		skipMigration: false,   // Skip migration completely (for testing)
		enableDetailedLogs: true // Enable verbose migration logs
	},

	sessionTimeout: 0, // In minutes

	/** Authenticated pages that do not require a SYS_Form row (ui-kit, …). */
	openFormPaths: ['/login', '/not-found', '/unauthorized', '/about', '/ui-kit'],
};

/** Normalize then match {@link environment.openFormPaths}. */
export function isOpenFormPath(path: string | null | undefined): boolean {
	if (!path) return true;
	const normalized = (path.startsWith('/') ? path : `/${path}`).split('?')[0].replace(/\/+$/, '') || '/';
	return environment.openFormPaths.indexOf(normalized) >= 0;
}

// dog = dev log;
export let dogF = false; // Framework log;
export let dog = !environment.production; // Current working log;