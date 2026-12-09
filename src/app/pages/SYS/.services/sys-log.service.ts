import { Injectable } from '@angular/core';
import { SYS_LogProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_LogService extends SYS_LogProvider {
	getType(qType: { Type: string; FromDate: any; ToDate: any }) {
		return this.commonService.connect('GET', 'SYS/Log/GetType', qType).toPromise();
	}
}