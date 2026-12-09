import { Injectable } from '@angular/core';
import { SYS_SyncJobProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_SyncJobService extends SYS_SyncJobProvider {
	exec(obj: any) {
		return this.commonService.connect('POST', 'SYS/SyncJob/Exec/', obj).toPromise();
	}
}