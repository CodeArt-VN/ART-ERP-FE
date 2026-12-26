import { Injectable } from '@angular/core';
import { CommonService } from '../core/common.service';
import { ApiSetting } from '../static/api-setting';

/**
 * ContractTemplateClause: GenCode CRUD + CustomAPI ByTemplate / Upsert helpers.
 */
@Injectable({ providedIn: 'root' })
export class ContractTemplateClauseService {
	constructor(private commonService: CommonService) {}

	listByTemplate(idContractTemplate: number): Promise<any[]> {
		return this.commonService
			.connect('GET', ApiSetting.apiDomain('CRM/ContractTemplateClause/ByTemplate'), { IDContractTemplate: idContractTemplate })
			.toPromise()
			.then((rows: any) => (Array.isArray(rows) ? rows : rows?.data || []));
	}

	upsert(body: any): Promise<any> {
		return this.commonService.connect('POST', ApiSetting.apiDomain('CRM/ContractTemplateClause/Upsert'), body).toPromise();
	}

	delete(id: number): Promise<any> {
		return this.commonService.connect('DELETE', ApiSetting.apiDomain('CRM/ContractTemplateClause/SoftDelete?Id=' + id), {}).toPromise();
	}
}
