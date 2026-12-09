import { Injectable } from '@angular/core';
import { CommonService } from 'src/app/services/core/common.service';

@Injectable({ providedIn: 'root' })
export class SYS_ConfigApiService {
	constructor(public commonService: CommonService) {}

	configByBranch(query: any) {
		return this.commonService.connect('GET', 'SYS/Config/ConfigByBranch', query).toPromise();
	}
}