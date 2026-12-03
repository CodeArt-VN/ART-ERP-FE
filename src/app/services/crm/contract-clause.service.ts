import { Injectable } from '@angular/core';
import { CommonService } from '../core/common.service';
import { ApiSetting } from '../static/api-setting';

/**
 * Interim FE client for CustomAPI CRM/ContractClause until tbl_CRM_ContractClause
 * is on EDMX + GenCode (then use CRM_ContractClauseProvider + global-variable action props).
 * Do not invent APIList.CRM_ContractClause.
 */
@Injectable({ providedIn: 'root' })
export class ContractClauseService {
	constructor(private commonService: CommonService) {}

	listByContract(idContract: number): Promise<any[]> {
		return this.commonService
			.connect('GET', ApiSetting.apiDomain('CRM/ContractClause'), { IDContract: idContract })
			.toPromise()
			.then((rows: any) => (Array.isArray(rows) ? rows : rows?.data || []));
	}

	upsert(body: any): Promise<any> {
		return this.commonService.connect('POST', ApiSetting.apiDomain('CRM/ContractClause'), body).toPromise();
	}

	delete(id: number): Promise<any> {
		return this.commonService.connect('DELETE', ApiSetting.apiDomain('CRM/ContractClause?Id=' + id), {}).toPromise();
	}

	copyFromTemplate(idContract: number, idContractTemplate: number, replaceExisting = true): Promise<any> {
		return this.commonService
			.connect('POST', ApiSetting.apiDomain('CRM/ContractClause/CopyFromTemplate'), {
				IDContract: idContract,
				IDContractTemplate: idContractTemplate,
				ReplaceExisting: replaceExisting,
			})
			.toPromise();
	}

	validatePaymentPercent(idContract: number): Promise<any> {
		return this.commonService
			.connect('POST', ApiSetting.apiDomain('CRM/ContractClause/ValidatePaymentPercent?IDContract=' + idContract), {})
			.toPromise();
	}

	allocatePayment(body: {
		IDIncomingPayment: number;
		IDContract?: number;
		IDCustomer?: number;
		IDBranch?: number;
		Lines: Array<{ IDContractClause: number; Amount: number; Name?: string; IDSaleOrder?: number; IDInvoice?: number }>;
	}): Promise<any> {
		return this.commonService.connect('POST', ApiSetting.apiDomain('CRM/ContractClause/AllocatePayment'), body).toPromise();
	}

	processPaymentDue(idContract: number, triggerType: string): Promise<any> {
		return this.commonService
			.connect('POST', ApiSetting.apiDomain('CRM/Contract/ProcessPaymentDue'), {
				IDContract: idContract,
				TriggerType: triggerType,
			})
			.toPromise();
	}
}
