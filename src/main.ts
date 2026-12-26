import { provideZoneChangeDetection } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { setAssetPath } from '@ionic/core/components';
import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { Capacitor } from '@capacitor/core';

// Ionic standalone không tự resolve svg/{name}.svg; catalog nằm ở /svg (ionicons + icon picker).
setAssetPath(new URL('.', document.baseURI).href);

const isDev = !environment.production;
let versionUrl = window.location.origin + environment.appLocation + 'version.json?t=' + new Date().getTime();
const isHybrid = Capacitor.getPlatform() !== 'web';

if (isDev || isHybrid) {
	loadPlatform();
} else {
	fetch(versionUrl)
		.then((response) => response.json())
		.then((data) => {
			const minVersion = data.minVersion;
			const latestVersion = data.latestVersion;
			if (environment.appVersion < minVersion) {
				const basePath = window.location.origin + environment.appLocation + environment.versionLocation.replace('{{REPLACE_VERSION}}', latestVersion);
				window.location.href = `${basePath}`;
			} else {
				loadPlatform();
			}
		})
		.catch((err) => {
			loadPlatform();
		});
}

// Tạo function load platform
export function loadPlatform() {
	platformBrowserDynamic()
		.bootstrapModule(AppModule, { applicationProviders: [provideZoneChangeDetection()] })
		.catch((err) => console.log(err));
}
