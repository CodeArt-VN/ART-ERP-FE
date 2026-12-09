import { Injectable } from '@angular/core';
import { SYS_TranslateProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_TranslateService extends SYS_TranslateProvider {
	getI18n(code: string) {
		return this.commonService.connect('GET', 'SYS/Translate/i18n/', { code }).toPromise();
	}

	generateTranslationFile() {
		return this.commonService.connect('POST', 'SYS/Translate/GenerateTranslationFile', null).toPromise();
	}
}