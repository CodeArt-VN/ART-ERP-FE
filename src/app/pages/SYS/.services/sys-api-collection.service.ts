import { Injectable } from '@angular/core';
import { SYS_APICollectionProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_APICollectionService extends SYS_APICollectionProvider {
	importJson(obj: any) {
		return this.commonService.connect('POST', 'SYS/APICollection/ImportJson/', obj).toPromise();
	}

	exportJson(obj: any) {
		return this.commonService.connect('POST', '/SYS/APICollection/ExportJson', obj).toPromise();
	}

	run(body: { Id: number; Variables?: any }) {
		return this.commonService.connect('POST', 'SYS/APICollection/Run', body).toPromise();
	}
}