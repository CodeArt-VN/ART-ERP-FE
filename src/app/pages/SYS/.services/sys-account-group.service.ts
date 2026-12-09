import { Injectable } from '@angular/core';
import { SYS_AccountGroupProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SYS_AccountGroupService extends SYS_AccountGroupProvider {
	getAnItemByQuery(query: { Id: number | string }) {
		return this.commonService.connect('GET', 'SYS/AccountGroup/GetAnItem', query).toPromise();
	}
}
