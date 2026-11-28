import { Injectable } from '@angular/core';
import { CommonService } from '../core/common.service';
import { ApiSetting } from '../static/api-setting';

/**
 * Interim FE client for CustomAPI CRM/ContractTemplateClause until
 * tbl_CRM_ContractTemplateClause is on EDMX + GenCode.
 * Do not invent APIList.CRM_ContractTemplateClause.
 */
@Injectable({ providedIn: 'root' })
export class ContractTemplateClauseService {
	constructor(private commonService: CommonService) {}

	listByTemplate(idContractTemplate: number): Promise<any[]> {
		return this.commonService
			.connect('GET', ApiSetting.apiDomain('CRM/ContractTemplateClause'), { IDContractTemplate: idContractTemplate })
			.toPromise()
			.then((rows: any) => (Array.isArray(rows) ? rows : rows?.data || []));
	}

	upsert(body: any): Promise<any> {
		return this.commonService.connect('POST', ApiSetting.apiDomain('CRM/ContractTemplateClause'), body).toPromise();
	}

	delete(id: number): Promise<any> {
		return this.commonService.connect('DELETE', ApiSetting.apiDomain('CRM/ContractTemplateClause?Id=' + id), {}).toPromise();
	}
}
