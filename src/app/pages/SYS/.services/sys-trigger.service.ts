import { Injectable } from '@angular/core';
import { SYS_TriggerProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_TriggerService extends SYS_TriggerProvider {
	run(body: { Id: number }) {
		return this.commonService.connect('POST', 'SYS/Trigger/Run', body).toPromise();
	}
}