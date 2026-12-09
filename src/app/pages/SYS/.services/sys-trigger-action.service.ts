import { Injectable } from '@angular/core';
import { SYS_TriggerActionProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_TriggerActionService extends SYS_TriggerActionProvider {
	putSort(obj: any) {
		return this.commonService.connect('PUT', 'SYS/TriggerAction/putSort', obj).toPromise();
	}
}