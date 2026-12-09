import { Injectable } from '@angular/core';
import { SYS_ActionAPIRunnerProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_ActionAPIRunnerService extends SYS_ActionAPIRunnerProvider {
	putSort(obj: any) {
		return this.commonService.connect('PUT', 'SYS/ActionAPIRunner/putSort', obj).toPromise();
	}
}