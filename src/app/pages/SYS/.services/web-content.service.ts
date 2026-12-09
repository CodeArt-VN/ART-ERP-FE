import { Injectable } from '@angular/core';
import { CommonService } from 'src/app/services/core/common.service';

@Injectable({ providedIn: 'root' })
export class WEB_ContentService {
	constructor(public commonService: CommonService) {}

	getAnItemByURL(query: any) {
		return this.commonService.connect('GET', 'WEB/Content/GetAnItemByURL', query).toPromise();
	}
}
