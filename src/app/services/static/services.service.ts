//------------------------------------------------------------------------------
// 
//    www.codeart.vn
//    hungvq@live.com
//    (+84)908.061.119
// 
//------------------------------------------------------------------------------


import { Injectable } from '@angular/core';
import { CommonService, exService } from '../core/common.service';
import { SearchConfig } from './search-config';


@Injectable({ providedIn: 'root' })
export class AC_APInvoiceProvider extends exService {
	resourceKey = 'AC_APInvoice';
	constructor(public commonService: CommonService) {
		super('AC_APInvoice', SearchConfig.getSearchFields('AC_APInvoice'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_APInvoiceDetailProvider extends exService {
	resourceKey = 'AC_APInvoiceDetail';
	constructor(public commonService: CommonService) {
		super('AC_APInvoiceDetail', SearchConfig.getSearchFields('AC_APInvoiceDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_ARInvoiceProvider extends exService {
	resourceKey = 'AC_ARInvoice';
	constructor(public commonService: CommonService) {
		super('AC_ARInvoice', SearchConfig.getSearchFields('AC_ARInvoice'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_ARInvoiceContentProvider extends exService {
	resourceKey = 'AC_ARInvoiceContent';
	constructor(public commonService: CommonService) {
		super('AC_ARInvoiceContent', SearchConfig.getSearchFields('AC_ARInvoiceContent'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_ARInvoiceDetailProvider extends exService {
	resourceKey = 'AC_ARInvoiceDetail';
	constructor(public commonService: CommonService) {
		super('AC_ARInvoiceDetail', SearchConfig.getSearchFields('AC_ARInvoiceDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_ARInvoiceSODetailProvider extends exService {
	resourceKey = 'AC_ARInvoiceSODetail';
	constructor(public commonService: CommonService) {
		super('AC_ARInvoiceSODetail', SearchConfig.getSearchFields('AC_ARInvoiceSODetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_CaseProvider extends exService {
	resourceKey = 'AC_Case';
	constructor(public commonService: CommonService) {
		super('AC_Case', SearchConfig.getSearchFields('AC_Case'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_JournalEntryProvider extends exService {
	resourceKey = 'AC_JournalEntry';
	constructor(public commonService: CommonService) {
		super('AC_JournalEntry', SearchConfig.getSearchFields('AC_JournalEntry'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_JournalEntryRowProvider extends exService {
	resourceKey = 'AC_JournalEntryRow';
	constructor(public commonService: CommonService) {
		super('AC_JournalEntryRow', SearchConfig.getSearchFields('AC_JournalEntryRow'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_PeriodCategoryProvider extends exService {
	resourceKey = 'AC_PeriodCategory';
	constructor(public commonService: CommonService) {
		super('AC_PeriodCategory', SearchConfig.getSearchFields('AC_PeriodCategory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class AC_PostingPeriodProvider extends exService {
	resourceKey = 'AC_PostingPeriod';
	constructor(public commonService: CommonService) {
		super('AC_PostingPeriod', SearchConfig.getSearchFields('AC_PostingPeriod'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_ApprovalRuleProvider extends exService {
	resourceKey = 'APPROVAL_ApprovalRule';
	constructor(public commonService: CommonService) {
		super('APPROVAL_ApprovalRule', SearchConfig.getSearchFields('APPROVAL_ApprovalRule'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_ApprovalRuleApproverProvider extends exService {
	resourceKey = 'APPROVAL_ApprovalRuleApprover';
	constructor(public commonService: CommonService) {
		super('APPROVAL_ApprovalRuleApprover', SearchConfig.getSearchFields('APPROVAL_ApprovalRuleApprover'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_ChangelogProvider extends exService {
	resourceKey = 'APPROVAL_Changelog';
	constructor(public commonService: CommonService) {
		super('APPROVAL_Changelog', SearchConfig.getSearchFields('APPROVAL_Changelog'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_CommentProvider extends exService {
	resourceKey = 'APPROVAL_Comment';
	constructor(public commonService: CommonService) {
		super('APPROVAL_Comment', SearchConfig.getSearchFields('APPROVAL_Comment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_NotificationProvider extends exService {
	resourceKey = 'APPROVAL_Notification';
	constructor(public commonService: CommonService) {
		super('APPROVAL_Notification', SearchConfig.getSearchFields('APPROVAL_Notification'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_RequestProvider extends exService {
	resourceKey = 'APPROVAL_Request';
	constructor(public commonService: CommonService) {
		super('APPROVAL_Request', SearchConfig.getSearchFields('APPROVAL_Request'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_RequestApproverProvider extends exService {
	resourceKey = 'APPROVAL_RequestApprover';
	constructor(public commonService: CommonService) {
		super('APPROVAL_RequestApprover', SearchConfig.getSearchFields('APPROVAL_RequestApprover'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class APPROVAL_TemplateProvider extends exService {
	resourceKey = 'APPROVAL_Template';
	constructor(public commonService: CommonService) {
		super('APPROVAL_Template', SearchConfig.getSearchFields('APPROVAL_Template'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_AccountProvider extends exService {
	resourceKey = 'BANK_Account';
	constructor(public commonService: CommonService) {
		super('BANK_Account', SearchConfig.getSearchFields('BANK_Account'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_IncomingPaymentProvider extends exService {
	resourceKey = 'BANK_IncomingPayment';
	constructor(public commonService: CommonService) {
		super('BANK_IncomingPayment', SearchConfig.getSearchFields('BANK_IncomingPayment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_IncomingPaymentDetailProvider extends exService {
	resourceKey = 'BANK_IncomingPaymentDetail';
	constructor(public commonService: CommonService) {
		super('BANK_IncomingPaymentDetail', SearchConfig.getSearchFields('BANK_IncomingPaymentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_OutgoingPaymentProvider extends exService {
	resourceKey = 'BANK_OutgoingPayment';
	constructor(public commonService: CommonService) {
		super('BANK_OutgoingPayment', SearchConfig.getSearchFields('BANK_OutgoingPayment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_OutgoingPaymentDetailProvider extends exService {
	resourceKey = 'BANK_OutgoingPaymentDetail';
	constructor(public commonService: CommonService) {
		super('BANK_OutgoingPaymentDetail', SearchConfig.getSearchFields('BANK_OutgoingPaymentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_PaymentTermProvider extends exService {
	resourceKey = 'BANK_PaymentTerm';
	constructor(public commonService: CommonService) {
		super('BANK_PaymentTerm', SearchConfig.getSearchFields('BANK_PaymentTerm'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_StatementMatchingCriteriaProvider extends exService {
	resourceKey = 'BANK_StatementMatchingCriteria';
	constructor(public commonService: CommonService) {
		super('BANK_StatementMatchingCriteria', SearchConfig.getSearchFields('BANK_StatementMatchingCriteria'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BANK_TransactionProvider extends exService {
	resourceKey = 'BANK_Transaction';
	constructor(public commonService: CommonService) {
		super('BANK_Transaction', SearchConfig.getSearchFields('BANK_Transaction'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BC_RevenueExpenditureComponentProvider extends exService {
	resourceKey = 'BC_RevenueExpenditureComponent';
	constructor(public commonService: CommonService) {
		super('BC_RevenueExpenditureComponent', SearchConfig.getSearchFields('BC_RevenueExpenditureComponent'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BC_RevenueExpenditureRefCodeProvider extends exService {
	resourceKey = 'BC_RevenueExpenditureRefCode';
	constructor(public commonService: CommonService) {
		super('BC_RevenueExpenditureRefCode', SearchConfig.getSearchFields('BC_RevenueExpenditureRefCode'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_CSVDataProvider extends exService {
	resourceKey = 'BI_CSVData';
	constructor(public commonService: CommonService) {
		super('BI_CSVData', SearchConfig.getSearchFields('BI_CSVData'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Daily_BalanceProvider extends exService {
	resourceKey = 'BI_Daily_Balance';
	constructor(public commonService: CommonService) {
		super('BI_Daily_Balance', SearchConfig.getSearchFields('BI_Daily_Balance'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Daily_DebtProvider extends exService {
	resourceKey = 'BI_Daily_Debt';
	constructor(public commonService: CommonService) {
		super('BI_Daily_Debt', SearchConfig.getSearchFields('BI_Daily_Debt'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Daily_GeneralProvider extends exService {
	resourceKey = 'BI_Daily_General';
	constructor(public commonService: CommonService) {
		super('BI_Daily_General', SearchConfig.getSearchFields('BI_Daily_General'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Daily_RevenueProvider extends exService {
	resourceKey = 'BI_Daily_Revenue';
	constructor(public commonService: CommonService) {
		super('BI_Daily_Revenue', SearchConfig.getSearchFields('BI_Daily_Revenue'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Daily_RevenueExpenditure1Provider extends exService {
	resourceKey = 'BI_Daily_RevenueExpenditure1';
	constructor(public commonService: CommonService) {
		super('BI_Daily_RevenueExpenditure1', SearchConfig.getSearchFields('BI_Daily_RevenueExpenditure1'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Daily_RevenueExpenditure2Provider extends exService {
	resourceKey = 'BI_Daily_RevenueExpenditure2';
	constructor(public commonService: CommonService) {
		super('BI_Daily_RevenueExpenditure2', SearchConfig.getSearchFields('BI_Daily_RevenueExpenditure2'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_DashboardProvider extends exService {
	resourceKey = 'BI_Dashboard';
	constructor(public commonService: CommonService) {
		super('BI_Dashboard', SearchConfig.getSearchFields('BI_Dashboard'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_DashboardDetailProvider extends exService {
	resourceKey = 'BI_DashboardDetail';
	constructor(public commonService: CommonService) {
		super('BI_DashboardDetail', SearchConfig.getSearchFields('BI_DashboardDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Finance_BalanceSheetCategoryProvider extends exService {
	resourceKey = 'BI_Finance_BalanceSheetCategory';
	constructor(public commonService: CommonService) {
		super('BI_Finance_BalanceSheetCategory', SearchConfig.getSearchFields('BI_Finance_BalanceSheetCategory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Finance_BalanceSheetsProvider extends exService {
	resourceKey = 'BI_Finance_BalanceSheets';
	constructor(public commonService: CommonService) {
		super('BI_Finance_BalanceSheets', SearchConfig.getSearchFields('BI_Finance_BalanceSheets'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Finance_CashFlowProvider extends exService {
	resourceKey = 'BI_Finance_CashFlow';
	constructor(public commonService: CommonService) {
		super('BI_Finance_CashFlow', SearchConfig.getSearchFields('BI_Finance_CashFlow'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Finance_IncomeStatementProvider extends exService {
	resourceKey = 'BI_Finance_IncomeStatement';
	constructor(public commonService: CommonService) {
		super('BI_Finance_IncomeStatement', SearchConfig.getSearchFields('BI_Finance_IncomeStatement'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Finance_ManagementProvider extends exService {
	resourceKey = 'BI_Finance_Management';
	constructor(public commonService: CommonService) {
		super('BI_Finance_Management', SearchConfig.getSearchFields('BI_Finance_Management'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_HRM_PayrollPerBranchProvider extends exService {
	resourceKey = 'BI_HRM_PayrollPerBranch';
	constructor(public commonService: CommonService) {
		super('BI_HRM_PayrollPerBranch', SearchConfig.getSearchFields('BI_HRM_PayrollPerBranch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_Operating_MarketResearchProvider extends exService {
	resourceKey = 'BI_Operating_MarketResearch';
	constructor(public commonService: CommonService) {
		super('BI_Operating_MarketResearch', SearchConfig.getSearchFields('BI_Operating_MarketResearch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_OppotunityProvider extends exService {
	resourceKey = 'BI_Oppotunity';
	constructor(public commonService: CommonService) {
		super('BI_Oppotunity', SearchConfig.getSearchFields('BI_Oppotunity'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_ReportProvider extends exService {
	resourceKey = 'BI_Report';
	constructor(public commonService: CommonService) {
		super('BI_Report', SearchConfig.getSearchFields('BI_Report'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_ReportTemplateProvider extends exService {
	resourceKey = 'BI_ReportTemplate';
	constructor(public commonService: CommonService) {
		super('BI_ReportTemplate', SearchConfig.getSearchFields('BI_ReportTemplate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BI_ReportTemplateDetailProvider extends exService {
	resourceKey = 'BI_ReportTemplateDetail';
	constructor(public commonService: CommonService) {
		super('BI_ReportTemplateDetail', SearchConfig.getSearchFields('BI_ReportTemplateDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BP_PartnerProvider extends exService {
	resourceKey = 'BP_Partner';
	constructor(public commonService: CommonService) {
		super('BP_Partner', SearchConfig.getSearchFields('BP_Partner'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BRA_BranchProvider extends exService {
	resourceKey = 'BRA_Branch';
	constructor(public commonService: CommonService) {
		super('BRA_Branch', SearchConfig.getSearchFields('BRA_Branch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class BSC_RevenueTargetProvider extends exService {
	resourceKey = 'BSC_RevenueTarget';
	constructor(public commonService: CommonService) {
		super('BSC_RevenueTarget', SearchConfig.getSearchFields('BSC_RevenueTarget'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ActivityProvider extends exService {
	resourceKey = 'CRM_Activity';
	constructor(public commonService: CommonService) {
		super('CRM_Activity', SearchConfig.getSearchFields('CRM_Activity'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_AttendanceProvider extends exService {
	resourceKey = 'CRM_Attendance';
	constructor(public commonService: CommonService) {
		super('CRM_Attendance', SearchConfig.getSearchFields('CRM_Attendance'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_BrandProvider extends exService {
	resourceKey = 'CRM_Brand';
	constructor(public commonService: CommonService) {
		super('CRM_Brand', SearchConfig.getSearchFields('CRM_Brand'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_BusinessPartnerGroupProvider extends exService {
	resourceKey = 'CRM_BusinessPartnerGroup';
	constructor(public commonService: CommonService) {
		super('CRM_BusinessPartnerGroup', SearchConfig.getSearchFields('CRM_BusinessPartnerGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_CampaignProvider extends exService {
	resourceKey = 'CRM_Campaign';
	constructor(public commonService: CommonService) {
		super('CRM_Campaign', SearchConfig.getSearchFields('CRM_Campaign'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_CampaignMemberProvider extends exService {
	resourceKey = 'CRM_CampaignMember';
	constructor(public commonService: CommonService) {
		super('CRM_CampaignMember', SearchConfig.getSearchFields('CRM_CampaignMember'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ConfigProvider extends exService {
	resourceKey = 'CRM_Config';
	constructor(public commonService: CommonService) {
		super('CRM_Config', SearchConfig.getSearchFields('CRM_Config'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ContactProvider extends exService {
	resourceKey = 'CRM_Contact';
	constructor(public commonService: CommonService) {
		super('CRM_Contact', SearchConfig.getSearchFields('CRM_Contact'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ContactReferenceProvider extends exService {
	resourceKey = 'CRM_ContactReference';
	constructor(public commonService: CommonService) {
		super('CRM_ContactReference', SearchConfig.getSearchFields('CRM_ContactReference'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ContactUDFProvider extends exService {
	resourceKey = 'CRM_ContactUDF';
	constructor(public commonService: CommonService) {
		super('CRM_ContactUDF', SearchConfig.getSearchFields('CRM_ContactUDF'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ContractProvider extends exService {
	resourceKey = 'CRM_Contract';
	constructor(public commonService: CommonService) {
		super('CRM_Contract', SearchConfig.getSearchFields('CRM_Contract'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ContractClauseProvider extends exService {
	resourceKey = 'CRM_ContractClause';
	constructor(public commonService: CommonService) {
		super('CRM_ContractClause', SearchConfig.getSearchFields('CRM_ContractClause'), commonService);
	}
}


@Injectable({ providedIn: 'root' })
export class CRM_ContractTemplateClauseProvider extends exService {
	resourceKey = 'CRM_ContractTemplateClause';
	constructor(public commonService: CommonService) {
		super('CRM_ContractTemplateClause', SearchConfig.getSearchFields('CRM_ContractTemplateClause'), commonService);
	}
}


@Injectable({ providedIn: 'root' })
export class CRM_CustomerProvider extends exService {
	resourceKey = 'CRM_Customer';
	constructor(public commonService: CommonService) {
		super('CRM_Customer', SearchConfig.getSearchFields('CRM_Customer'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_ExecuteDeptMapProvider extends exService {
	resourceKey = 'CRM_ExecuteDeptMap';
	constructor(public commonService: CommonService) {
		super('CRM_ExecuteDeptMap', SearchConfig.getSearchFields('CRM_ExecuteDeptMap'), commonService);
	}
}


@Injectable({ providedIn: 'root' })
export class CRM_HallProvider extends exService {
	resourceKey = 'CRM_Hall';
	constructor(public commonService: CommonService) {
		super('CRM_Hall', SearchConfig.getSearchFields('CRM_Hall'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_HallBookingProvider extends exService {
	resourceKey = 'CRM_HallBooking';
	constructor(public commonService: CommonService) {
		super('CRM_HallBooking', SearchConfig.getSearchFields('CRM_HallBooking'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_LeadProvider extends exService {
	resourceKey = 'CRM_Lead';
	constructor(public commonService: CommonService) {
		super('CRM_Lead', SearchConfig.getSearchFields('CRM_Lead'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_MemberCardProvider extends exService {
	resourceKey = 'CRM_MemberCard';
	constructor(public commonService: CommonService) {
		super('CRM_MemberCard', SearchConfig.getSearchFields('CRM_MemberCard'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_MembershipLoyaltyProvider extends exService {
	resourceKey = 'CRM_MembershipLoyalty';
	constructor(public commonService: CommonService) {
		super('CRM_MembershipLoyalty', SearchConfig.getSearchFields('CRM_MembershipLoyalty'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_MembershipLoyaltyHistoryProvider extends exService {
	resourceKey = 'CRM_MembershipLoyaltyHistory';
	constructor(public commonService: CommonService) {
		super('CRM_MembershipLoyaltyHistory', SearchConfig.getSearchFields('CRM_MembershipLoyaltyHistory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_OpportunityProvider extends exService {
	resourceKey = 'CRM_Opportunity';
	constructor(public commonService: CommonService) {
		super('CRM_Opportunity', SearchConfig.getSearchFields('CRM_Opportunity'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_OpportunityContactProvider extends exService {
	resourceKey = 'CRM_OpportunityContact';
	constructor(public commonService: CommonService) {
		super('CRM_OpportunityContact', SearchConfig.getSearchFields('CRM_OpportunityContact'), commonService);
	}
}


@Injectable({ providedIn: 'root' })
export class CRM_OpportunityStageHistoryProvider extends exService {
	resourceKey = 'CRM_OpportunityStageHistory';
	constructor(public commonService: CommonService) {
		super('CRM_OpportunityStageHistory', SearchConfig.getSearchFields('CRM_OpportunityStageHistory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_OutletsProvider extends exService {
	resourceKey = 'CRM_Outlets';
	constructor(public commonService: CommonService) {
		super('CRM_Outlets', SearchConfig.getSearchFields('CRM_Outlets'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PartnerAddressProvider extends exService {
	resourceKey = 'CRM_PartnerAddress';
	constructor(public commonService: CommonService) {
		super('CRM_PartnerAddress', SearchConfig.getSearchFields('CRM_PartnerAddress'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PartnerBankAccountProvider extends exService {
	resourceKey = 'CRM_PartnerBankAccount';
	constructor(public commonService: CommonService) {
		super('CRM_PartnerBankAccount', SearchConfig.getSearchFields('CRM_PartnerBankAccount'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PartnerTaxInfoProvider extends exService {
	resourceKey = 'CRM_PartnerTaxInfo';
	constructor(public commonService: CommonService) {
		super('CRM_PartnerTaxInfo', SearchConfig.getSearchFields('CRM_PartnerTaxInfo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PersonInfoProvider extends exService {
	resourceKey = 'CRM_PersonInfo';
	constructor(public commonService: CommonService) {
		super('CRM_PersonInfo', SearchConfig.getSearchFields('CRM_PersonInfo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PipelineProvider extends exService {
	resourceKey = 'CRM_Pipeline';
	constructor(public commonService: CommonService) {
		super('CRM_Pipeline', SearchConfig.getSearchFields('CRM_Pipeline'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PipelineRuleProvider extends exService {
	resourceKey = 'CRM_PipelineRule';
	constructor(public commonService: CommonService) {
		super('CRM_PipelineRule', SearchConfig.getSearchFields('CRM_PipelineRule'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PipelineStageProvider extends exService {
	resourceKey = 'CRM_PipelineStage';
	constructor(public commonService: CommonService) {
		super('CRM_PipelineStage', SearchConfig.getSearchFields('CRM_PipelineStage'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PipelineStageTaskProvider extends exService {
	resourceKey = 'CRM_PipelineStageTask';
	constructor(public commonService: CommonService) {
		super('CRM_PipelineStageTask', SearchConfig.getSearchFields('CRM_PipelineStageTask'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PolBenefitProvider extends exService {
	resourceKey = 'CRM_PolBenefit';
	constructor(public commonService: CommonService) {
		super('CRM_PolBenefit', SearchConfig.getSearchFields('CRM_PolBenefit'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PolLevelProvider extends exService {
	resourceKey = 'CRM_PolLevel';
	constructor(public commonService: CommonService) {
		super('CRM_PolLevel', SearchConfig.getSearchFields('CRM_PolLevel'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PolLevelBenefitProvider extends exService {
	resourceKey = 'CRM_PolLevelBenefit';
	constructor(public commonService: CommonService) {
		super('CRM_PolLevelBenefit', SearchConfig.getSearchFields('CRM_PolLevelBenefit'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PolLevelGroupProvider extends exService {
	resourceKey = 'CRM_PolLevelGroup';
	constructor(public commonService: CommonService) {
		super('CRM_PolLevelGroup', SearchConfig.getSearchFields('CRM_PolLevelGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PolLevelGroupBrandProvider extends exService {
	resourceKey = 'CRM_PolLevelGroupBrand';
	constructor(public commonService: CommonService) {
		super('CRM_PolLevelGroupBrand', SearchConfig.getSearchFields('CRM_PolLevelGroupBrand'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_PolLoyaltyProvider extends exService {
	resourceKey = 'CRM_PolLoyalty';
	constructor(public commonService: CommonService) {
		super('CRM_PolLoyalty', SearchConfig.getSearchFields('CRM_PolLoyalty'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_QuotationProvider extends exService {
	resourceKey = 'CRM_Quotation';
	constructor(public commonService: CommonService) {
		super('CRM_Quotation', SearchConfig.getSearchFields('CRM_Quotation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_RewardProvider extends exService {
	resourceKey = 'CRM_Reward';
	constructor(public commonService: CommonService) {
		super('CRM_Reward', SearchConfig.getSearchFields('CRM_Reward'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_RewardCategoryProvider extends exService {
	resourceKey = 'CRM_RewardCategory';
	constructor(public commonService: CommonService) {
		super('CRM_RewardCategory', SearchConfig.getSearchFields('CRM_RewardCategory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_RouteProvider extends exService {
	resourceKey = 'CRM_Route';
	constructor(public commonService: CommonService) {
		super('CRM_Route', SearchConfig.getSearchFields('CRM_Route'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_RouteDetailProvider extends exService {
	resourceKey = 'CRM_RouteDetail';
	constructor(public commonService: CommonService) {
		super('CRM_RouteDetail', SearchConfig.getSearchFields('CRM_RouteDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class CRM_VoucherProvider extends exService {
	resourceKey = 'CRM_Voucher';
	constructor(public commonService: CommonService) {
		super('CRM_Voucher', SearchConfig.getSearchFields('CRM_Voucher'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_CollectionProvider extends exService {
	resourceKey = 'DCM_Collection';
	constructor(public commonService: CommonService) {
		super('DCM_Collection', SearchConfig.getSearchFields('DCM_Collection'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_CollectionDataProvider extends exService {
	resourceKey = 'DCM_CollectionData';
	constructor(public commonService: CommonService) {
		super('DCM_CollectionData', SearchConfig.getSearchFields('DCM_CollectionData'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_CollectionDataCommentProvider extends exService {
	resourceKey = 'DCM_CollectionDataComment';
	constructor(public commonService: CommonService) {
		super('DCM_CollectionDataComment', SearchConfig.getSearchFields('DCM_CollectionDataComment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_CollectionDataLogProvider extends exService {
	resourceKey = 'DCM_CollectionDataLog';
	constructor(public commonService: CommonService) {
		super('DCM_CollectionDataLog', SearchConfig.getSearchFields('DCM_CollectionDataLog'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_CommentProvider extends exService {
	resourceKey = 'DCM_Comment';
	constructor(public commonService: CommonService) {
		super('DCM_Comment', SearchConfig.getSearchFields('DCM_Comment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_DataDictionaryProvider extends exService {
	resourceKey = 'DCM_DataDictionary';
	constructor(public commonService: CommonService) {
		super('DCM_DataDictionary', SearchConfig.getSearchFields('DCM_DataDictionary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_DataTypeProvider extends exService {
	resourceKey = 'DCM_DataType';
	constructor(public commonService: CommonService) {
		super('DCM_DataType', SearchConfig.getSearchFields('DCM_DataType'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_PageProvider extends exService {
	resourceKey = 'DCM_Page';
	constructor(public commonService: CommonService) {
		super('DCM_Page', SearchConfig.getSearchFields('DCM_Page'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_ProjectProvider extends exService {
	resourceKey = 'DCM_Project';
	constructor(public commonService: CommonService) {
		super('DCM_Project', SearchConfig.getSearchFields('DCM_Project'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DCM_ProjectPersonProvider extends exService {
	resourceKey = 'DCM_ProjectPerson';
	constructor(public commonService: CommonService) {
		super('DCM_ProjectPerson', SearchConfig.getSearchFields('DCM_ProjectPerson'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class DM_PR_ProgramItemProvider extends exService {
	resourceKey = 'DM_PR_ProgramItem';
	constructor(public commonService: CommonService) {
		super('DM_PR_ProgramItem', SearchConfig.getSearchFields('DM_PR_ProgramItem'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class FINANCE_CostCenterProvider extends exService {
	resourceKey = 'FINANCE_CostCenter';
	constructor(public commonService: CommonService) {
		super('FINANCE_CostCenter', SearchConfig.getSearchFields('FINANCE_CostCenter'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class FINANCE_GeneralLedgerProvider extends exService {
	resourceKey = 'FINANCE_GeneralLedger';
	constructor(public commonService: CommonService) {
		super('FINANCE_GeneralLedger', SearchConfig.getSearchFields('FINANCE_GeneralLedger'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class FINANCE_TaxDefinitionProvider extends exService {
	resourceKey = 'FINANCE_TaxDefinition';
	constructor(public commonService: CommonService) {
		super('FINANCE_TaxDefinition', SearchConfig.getSearchFields('FINANCE_TaxDefinition'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_ContractTemplateProvider extends exService {
	resourceKey = 'HRM_ContractTemplate';
	constructor(public commonService: CommonService) {
		super('HRM_ContractTemplate', SearchConfig.getSearchFields('HRM_ContractTemplate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_DataDictionaryProvider extends exService {
	resourceKey = 'HRM_DataDictionary';
	constructor(public commonService: CommonService) {
		super('HRM_DataDictionary', SearchConfig.getSearchFields('HRM_DataDictionary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_DeductionOnSalaryProvider extends exService {
	resourceKey = 'HRM_DeductionOnSalary';
	constructor(public commonService: CommonService) {
		super('HRM_DeductionOnSalary', SearchConfig.getSearchFields('HRM_DeductionOnSalary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_LeaveTypeProvider extends exService {
	resourceKey = 'HRM_LeaveType';
	constructor(public commonService: CommonService) {
		super('HRM_LeaveType', SearchConfig.getSearchFields('HRM_LeaveType'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_OpenScheduleProvider extends exService {
	resourceKey = 'HRM_OpenSchedule';
	constructor(public commonService: CommonService) {
		super('HRM_OpenSchedule', SearchConfig.getSearchFields('HRM_OpenSchedule'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PayrollElementProvider extends exService {
	resourceKey = 'HRM_PayrollElement';
	constructor(public commonService: CommonService) {
		super('HRM_PayrollElement', SearchConfig.getSearchFields('HRM_PayrollElement'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PayrollPaySheetMasterProvider extends exService {
	resourceKey = 'HRM_PayrollPaySheetMaster';
	constructor(public commonService: CommonService) {
		super('HRM_PayrollPaySheetMaster', SearchConfig.getSearchFields('HRM_PayrollPaySheetMaster'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PayrollPaySheetMasterSalaryDecisionProvider extends exService {
	resourceKey = 'HRM_PayrollPaySheetMasterSalaryDecision';
	constructor(public commonService: CommonService) {
		super('HRM_PayrollPaySheetMasterSalaryDecision', SearchConfig.getSearchFields('HRM_PayrollPaySheetMasterSalaryDecision'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PayrollTemplateProvider extends exService {
	resourceKey = 'HRM_PayrollTemplate';
	constructor(public commonService: CommonService) {
		super('HRM_PayrollTemplate', SearchConfig.getSearchFields('HRM_PayrollTemplate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PayrollTemplateDetailProvider extends exService {
	resourceKey = 'HRM_PayrollTemplateDetail';
	constructor(public commonService: CommonService) {
		super('HRM_PayrollTemplateDetail', SearchConfig.getSearchFields('HRM_PayrollTemplateDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PersonalIncomePaymentProcessProvider extends exService {
	resourceKey = 'HRM_PersonalIncomePaymentProcess';
	constructor(public commonService: CommonService) {
		super('HRM_PersonalIncomePaymentProcess', SearchConfig.getSearchFields('HRM_PersonalIncomePaymentProcess'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolBenefitProvider extends exService {
	resourceKey = 'HRM_PolBenefit';
	constructor(public commonService: CommonService) {
		super('HRM_PolBenefit', SearchConfig.getSearchFields('HRM_PolBenefit'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolBenefitDetailProvider extends exService {
	resourceKey = 'HRM_PolBenefitDetail';
	constructor(public commonService: CommonService) {
		super('HRM_PolBenefitDetail', SearchConfig.getSearchFields('HRM_PolBenefitDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolEmployeeProvider extends exService {
	resourceKey = 'HRM_PolEmployee';
	constructor(public commonService: CommonService) {
		super('HRM_PolEmployee', SearchConfig.getSearchFields('HRM_PolEmployee'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolicyHolidayProvider extends exService {
	resourceKey = 'HRM_PolicyHoliday';
	constructor(public commonService: CommonService) {
		super('HRM_PolicyHoliday', SearchConfig.getSearchFields('HRM_PolicyHoliday'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolicyPaidTimeOffProvider extends exService {
	resourceKey = 'HRM_PolicyPaidTimeOff';
	constructor(public commonService: CommonService) {
		super('HRM_PolicyPaidTimeOff', SearchConfig.getSearchFields('HRM_PolicyPaidTimeOff'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolicyPaidTimeOffGrantsByLengthOfServicesProvider extends exService {
	resourceKey = 'HRM_PolicyPaidTimeOffGrantsByLengthOfServices';
	constructor(public commonService: CommonService) {
		super('HRM_PolicyPaidTimeOffGrantsByLengthOfServices', SearchConfig.getSearchFields('HRM_PolicyPaidTimeOffGrantsByLengthOfServices'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolInsuranceProvider extends exService {
	resourceKey = 'HRM_PolInsurance';
	constructor(public commonService: CommonService) {
		super('HRM_PolInsurance', SearchConfig.getSearchFields('HRM_PolInsurance'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolInsuranceDetailProvider extends exService {
	resourceKey = 'HRM_PolInsuranceDetail';
	constructor(public commonService: CommonService) {
		super('HRM_PolInsuranceDetail', SearchConfig.getSearchFields('HRM_PolInsuranceDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolOvertimeProvider extends exService {
	resourceKey = 'HRM_PolOvertime';
	constructor(public commonService: CommonService) {
		super('HRM_PolOvertime', SearchConfig.getSearchFields('HRM_PolOvertime'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolOvertimeRateProvider extends exService {
	resourceKey = 'HRM_PolOvertimeRate';
	constructor(public commonService: CommonService) {
		super('HRM_PolOvertimeRate', SearchConfig.getSearchFields('HRM_PolOvertimeRate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolOverTimeRateApplyForBranchProvider extends exService {
	resourceKey = 'HRM_PolOverTimeRateApplyForBranch';
	constructor(public commonService: CommonService) {
		super('HRM_PolOverTimeRateApplyForBranch', SearchConfig.getSearchFields('HRM_PolOverTimeRateApplyForBranch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolSalaryProvider extends exService {
	resourceKey = 'HRM_PolSalary';
	constructor(public commonService: CommonService) {
		super('HRM_PolSalary', SearchConfig.getSearchFields('HRM_PolSalary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_PolTaxProvider extends exService {
	resourceKey = 'HRM_PolTax';
	constructor(public commonService: CommonService) {
		super('HRM_PolTax', SearchConfig.getSearchFields('HRM_PolTax'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_ShiftProvider extends exService {
	resourceKey = 'HRM_Shift';
	constructor(public commonService: CommonService) {
		super('HRM_Shift', SearchConfig.getSearchFields('HRM_Shift'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_ShiftInTimesheetProvider extends exService {
	resourceKey = 'HRM_ShiftInTimesheet';
	constructor(public commonService: CommonService) {
		super('HRM_ShiftInTimesheet', SearchConfig.getSearchFields('HRM_ShiftInTimesheet'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffProvider extends exService {
	resourceKey = 'HRM_Staff';
	constructor(public commonService: CommonService) {
		super('HRM_Staff', SearchConfig.getSearchFields('HRM_Staff'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_Staff_CLApprovalProvider extends exService {
	resourceKey = 'HRM_Staff_CLApproval';
	constructor(public commonService: CommonService) {
		super('HRM_Staff_CLApproval', SearchConfig.getSearchFields('HRM_Staff_CLApproval'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_Staff_ConcurrentPositionProvider extends exService {
	resourceKey = 'HRM_Staff_ConcurrentPosition';
	constructor(public commonService: CommonService) {
		super('HRM_Staff_ConcurrentPosition', SearchConfig.getSearchFields('HRM_Staff_ConcurrentPosition'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffAcademicLevelProvider extends exService {
	resourceKey = 'HRM_StaffAcademicLevel';
	constructor(public commonService: CommonService) {
		super('HRM_StaffAcademicLevel', SearchConfig.getSearchFields('HRM_StaffAcademicLevel'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffAddressProvider extends exService {
	resourceKey = 'HRM_StaffAddress';
	constructor(public commonService: CommonService) {
		super('HRM_StaffAddress', SearchConfig.getSearchFields('HRM_StaffAddress'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffAgreementProvider extends exService {
	resourceKey = 'HRM_StaffAgreement';
	constructor(public commonService: CommonService) {
		super('HRM_StaffAgreement', SearchConfig.getSearchFields('HRM_StaffAgreement'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffAgreementDetailProvider extends exService {
	resourceKey = 'HRM_StaffAgreementDetail';
	constructor(public commonService: CommonService) {
		super('HRM_StaffAgreementDetail', SearchConfig.getSearchFields('HRM_StaffAgreementDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffAllowanceProvider extends exService {
	resourceKey = 'HRM_StaffAllowance';
	constructor(public commonService: CommonService) {
		super('HRM_StaffAllowance', SearchConfig.getSearchFields('HRM_StaffAllowance'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffAnotherSkillProvider extends exService {
	resourceKey = 'HRM_StaffAnotherSkill';
	constructor(public commonService: CommonService) {
		super('HRM_StaffAnotherSkill', SearchConfig.getSearchFields('HRM_StaffAnotherSkill'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffBankProvider extends exService {
	resourceKey = 'HRM_StaffBank';
	constructor(public commonService: CommonService) {
		super('HRM_StaffBank', SearchConfig.getSearchFields('HRM_StaffBank'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffBasicInfoProvider extends exService {
	resourceKey = 'HRM_StaffBasicInfo';
	constructor(public commonService: CommonService) {
		super('HRM_StaffBasicInfo', SearchConfig.getSearchFields('HRM_StaffBasicInfo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffBounusOnSalaryProvider extends exService {
	resourceKey = 'HRM_StaffBounusOnSalary';
	constructor(public commonService: CommonService) {
		super('HRM_StaffBounusOnSalary', SearchConfig.getSearchFields('HRM_StaffBounusOnSalary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffCompulsoryInsuranceProvider extends exService {
	resourceKey = 'HRM_StaffCompulsoryInsurance';
	constructor(public commonService: CommonService) {
		super('HRM_StaffCompulsoryInsurance', SearchConfig.getSearchFields('HRM_StaffCompulsoryInsurance'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffConcurrentPositionProvider extends exService {
	resourceKey = 'HRM_StaffConcurrentPosition';
	constructor(public commonService: CommonService) {
		super('HRM_StaffConcurrentPosition', SearchConfig.getSearchFields('HRM_StaffConcurrentPosition'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffConcurrentProbationryPositionProvider extends exService {
	resourceKey = 'HRM_StaffConcurrentProbationryPosition';
	constructor(public commonService: CommonService) {
		super('HRM_StaffConcurrentProbationryPosition', SearchConfig.getSearchFields('HRM_StaffConcurrentProbationryPosition'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffContractProvider extends exService {
	resourceKey = 'HRM_StaffContract';
	constructor(public commonService: CommonService) {
		super('HRM_StaffContract', SearchConfig.getSearchFields('HRM_StaffContract'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffCurrentWorkingProvider extends exService {
	resourceKey = 'HRM_StaffCurrentWorking';
	constructor(public commonService: CommonService) {
		super('HRM_StaffCurrentWorking', SearchConfig.getSearchFields('HRM_StaffCurrentWorking'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffDeductionOnSalaryProvider extends exService {
	resourceKey = 'HRM_StaffDeductionOnSalary';
	constructor(public commonService: CommonService) {
		super('HRM_StaffDeductionOnSalary', SearchConfig.getSearchFields('HRM_StaffDeductionOnSalary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffEnrollmentProvider extends exService {
	resourceKey = 'HRM_StaffEnrollment';
	constructor(public commonService: CommonService) {
		super('HRM_StaffEnrollment', SearchConfig.getSearchFields('HRM_StaffEnrollment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffEnrollmentDetailProvider extends exService {
	resourceKey = 'HRM_StaffEnrollmentDetail';
	constructor(public commonService: CommonService) {
		super('HRM_StaffEnrollmentDetail', SearchConfig.getSearchFields('HRM_StaffEnrollmentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffFamilyProvider extends exService {
	resourceKey = 'HRM_StaffFamily';
	constructor(public commonService: CommonService) {
		super('HRM_StaffFamily', SearchConfig.getSearchFields('HRM_StaffFamily'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffForeignLanguageProvider extends exService {
	resourceKey = 'HRM_StaffForeignLanguage';
	constructor(public commonService: CommonService) {
		super('HRM_StaffForeignLanguage', SearchConfig.getSearchFields('HRM_StaffForeignLanguage'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffIdentityCardAndPITProvider extends exService {
	resourceKey = 'HRM_StaffIdentityCardAndPIT';
	constructor(public commonService: CommonService) {
		super('HRM_StaffIdentityCardAndPIT', SearchConfig.getSearchFields('HRM_StaffIdentityCardAndPIT'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffInsurancePaymentProcessProvider extends exService {
	resourceKey = 'HRM_StaffInsurancePaymentProcess';
	constructor(public commonService: CommonService) {
		super('HRM_StaffInsurancePaymentProcess', SearchConfig.getSearchFields('HRM_StaffInsurancePaymentProcess'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffInternetAccountProvider extends exService {
	resourceKey = 'HRM_StaffInternetAccount';
	constructor(public commonService: CommonService) {
		super('HRM_StaffInternetAccount', SearchConfig.getSearchFields('HRM_StaffInternetAccount'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffLaborContractProvider extends exService {
	resourceKey = 'HRM_StaffLaborContract';
	constructor(public commonService: CommonService) {
		super('HRM_StaffLaborContract', SearchConfig.getSearchFields('HRM_StaffLaborContract'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffLearningProcessProvider extends exService {
	resourceKey = 'HRM_StaffLearningProcess';
	constructor(public commonService: CommonService) {
		super('HRM_StaffLearningProcess', SearchConfig.getSearchFields('HRM_StaffLearningProcess'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffLeaveBalanceHistoryProvider extends exService {
	resourceKey = 'HRM_StaffLeaveBalanceHistory';
	constructor(public commonService: CommonService) {
		super('HRM_StaffLeaveBalanceHistory', SearchConfig.getSearchFields('HRM_StaffLeaveBalanceHistory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffOvertimeRequestProvider extends exService {
	resourceKey = 'HRM_StaffOvertimeRequest';
	constructor(public commonService: CommonService) {
		super('HRM_StaffOvertimeRequest', SearchConfig.getSearchFields('HRM_StaffOvertimeRequest'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPayrollProvider extends exService {
	resourceKey = 'HRM_StaffPayroll';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPayroll', SearchConfig.getSearchFields('HRM_StaffPayroll'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPayrollConfigProvider extends exService {
	resourceKey = 'HRM_StaffPayrollConfig';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPayrollConfig', SearchConfig.getSearchFields('HRM_StaffPayrollConfig'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPhoneProvider extends exService {
	resourceKey = 'HRM_StaffPhone';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPhone', SearchConfig.getSearchFields('HRM_StaffPhone'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPolBenefitEnrollmentProvider extends exService {
	resourceKey = 'HRM_StaffPolBenefitEnrollment';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPolBenefitEnrollment', SearchConfig.getSearchFields('HRM_StaffPolBenefitEnrollment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPolBenefitEnrollmentDetailProvider extends exService {
	resourceKey = 'HRM_StaffPolBenefitEnrollmentDetail';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPolBenefitEnrollmentDetail', SearchConfig.getSearchFields('HRM_StaffPolBenefitEnrollmentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPolEmployeeDecisionProvider extends exService {
	resourceKey = 'HRM_StaffPolEmployeeDecision';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPolEmployeeDecision', SearchConfig.getSearchFields('HRM_StaffPolEmployeeDecision'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPolEmployeeDecisionDetailProvider extends exService {
	resourceKey = 'HRM_StaffPolEmployeeDecisionDetail';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPolEmployeeDecisionDetail', SearchConfig.getSearchFields('HRM_StaffPolEmployeeDecisionDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPolInsuranceEnrollmentProvider extends exService {
	resourceKey = 'HRM_StaffPolInsuranceEnrollment';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPolInsuranceEnrollment', SearchConfig.getSearchFields('HRM_StaffPolInsuranceEnrollment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPolInsuranceEnrollmentDetailProvider extends exService {
	resourceKey = 'HRM_StaffPolInsuranceEnrollmentDetail';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPolInsuranceEnrollmentDetail', SearchConfig.getSearchFields('HRM_StaffPolInsuranceEnrollmentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffPTOEnrollmentProvider extends exService {
	resourceKey = 'HRM_StaffPTOEnrollment';
	constructor(public commonService: CommonService) {
		super('HRM_StaffPTOEnrollment', SearchConfig.getSearchFields('HRM_StaffPTOEnrollment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffRecordOvertimeProvider extends exService {
	resourceKey = 'HRM_StaffRecordOvertime';
	constructor(public commonService: CommonService) {
		super('HRM_StaffRecordOvertime', SearchConfig.getSearchFields('HRM_StaffRecordOvertime'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffRecordPayrollProvider extends exService {
	resourceKey = 'HRM_StaffRecordPayroll';
	constructor(public commonService: CommonService) {
		super('HRM_StaffRecordPayroll', SearchConfig.getSearchFields('HRM_StaffRecordPayroll'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffRecruitmentInfoProvider extends exService {
	resourceKey = 'HRM_StaffRecruitmentInfo';
	constructor(public commonService: CommonService) {
		super('HRM_StaffRecruitmentInfo', SearchConfig.getSearchFields('HRM_StaffRecruitmentInfo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffResignationInfoProvider extends exService {
	resourceKey = 'HRM_StaffResignationInfo';
	constructor(public commonService: CommonService) {
		super('HRM_StaffResignationInfo', SearchConfig.getSearchFields('HRM_StaffResignationInfo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffSalaryDecisionProvider extends exService {
	resourceKey = 'HRM_StaffSalaryDecision';
	constructor(public commonService: CommonService) {
		super('HRM_StaffSalaryDecision', SearchConfig.getSearchFields('HRM_StaffSalaryDecision'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffScheduleProvider extends exService {
	resourceKey = 'HRM_StaffSchedule';
	constructor(public commonService: CommonService) {
		super('HRM_StaffSchedule', SearchConfig.getSearchFields('HRM_StaffSchedule'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffSpecializedFieldProvider extends exService {
	resourceKey = 'HRM_StaffSpecializedField';
	constructor(public commonService: CommonService) {
		super('HRM_StaffSpecializedField', SearchConfig.getSearchFields('HRM_StaffSpecializedField'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffSpecializedSkillProvider extends exService {
	resourceKey = 'HRM_StaffSpecializedSkill';
	constructor(public commonService: CommonService) {
		super('HRM_StaffSpecializedSkill', SearchConfig.getSearchFields('HRM_StaffSpecializedSkill'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffStaffAndFamilyJobProvider extends exService {
	resourceKey = 'HRM_StaffStaffAndFamilyJob';
	constructor(public commonService: CommonService) {
		super('HRM_StaffStaffAndFamilyJob', SearchConfig.getSearchFields('HRM_StaffStaffAndFamilyJob'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffTimeOffProvider extends exService {
	resourceKey = 'HRM_StaffTimeOff';
	constructor(public commonService: CommonService) {
		super('HRM_StaffTimeOff', SearchConfig.getSearchFields('HRM_StaffTimeOff'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffTimeOffRequestProvider extends exService {
	resourceKey = 'HRM_StaffTimeOffRequest';
	constructor(public commonService: CommonService) {
		super('HRM_StaffTimeOffRequest', SearchConfig.getSearchFields('HRM_StaffTimeOffRequest'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffTimesheetEnrollmentProvider extends exService {
	resourceKey = 'HRM_StaffTimesheetEnrollment';
	constructor(public commonService: CommonService) {
		super('HRM_StaffTimesheetEnrollment', SearchConfig.getSearchFields('HRM_StaffTimesheetEnrollment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffTrainingProcessProvider extends exService {
	resourceKey = 'HRM_StaffTrainingProcess';
	constructor(public commonService: CommonService) {
		super('HRM_StaffTrainingProcess', SearchConfig.getSearchFields('HRM_StaffTrainingProcess'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffTrainingProcessSkillProvider extends exService {
	resourceKey = 'HRM_StaffTrainingProcessSkill';
	constructor(public commonService: CommonService) {
		super('HRM_StaffTrainingProcessSkill', SearchConfig.getSearchFields('HRM_StaffTrainingProcessSkill'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffUDFProvider extends exService {
	resourceKey = 'HRM_StaffUDF';
	constructor(public commonService: CommonService) {
		super('HRM_StaffUDF', SearchConfig.getSearchFields('HRM_StaffUDF'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffWelfareProvider extends exService {
	resourceKey = 'HRM_StaffWelfare';
	constructor(public commonService: CommonService) {
		super('HRM_StaffWelfare', SearchConfig.getSearchFields('HRM_StaffWelfare'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffWorkExperienceProvider extends exService {
	resourceKey = 'HRM_StaffWorkExperience';
	constructor(public commonService: CommonService) {
		super('HRM_StaffWorkExperience', SearchConfig.getSearchFields('HRM_StaffWorkExperience'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffWorkingDiaryProvider extends exService {
	resourceKey = 'HRM_StaffWorkingDiary';
	constructor(public commonService: CommonService) {
		super('HRM_StaffWorkingDiary', SearchConfig.getSearchFields('HRM_StaffWorkingDiary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_StaffWorkRuleViolationProvider extends exService {
	resourceKey = 'HRM_StaffWorkRuleViolation';
	constructor(public commonService: CommonService) {
		super('HRM_StaffWorkRuleViolation', SearchConfig.getSearchFields('HRM_StaffWorkRuleViolation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetProvider extends exService {
	resourceKey = 'HRM_Timesheet';
	constructor(public commonService: CommonService) {
		super('HRM_Timesheet', SearchConfig.getSearchFields('HRM_Timesheet'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetAndHolidayProvider extends exService {
	resourceKey = 'HRM_TimesheetAndHoliday';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetAndHoliday', SearchConfig.getSearchFields('HRM_TimesheetAndHoliday'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetCheckInCodeProvider extends exService {
	resourceKey = 'HRM_TimesheetCheckInCode';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetCheckInCode', SearchConfig.getSearchFields('HRM_TimesheetCheckInCode'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetCycleProvider extends exService {
	resourceKey = 'HRM_TimesheetCycle';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetCycle', SearchConfig.getSearchFields('HRM_TimesheetCycle'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetCycleDetailProvider extends exService {
	resourceKey = 'HRM_TimesheetCycleDetail';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetCycleDetail', SearchConfig.getSearchFields('HRM_TimesheetCycleDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetFormulaProvider extends exService {
	resourceKey = 'HRM_TimesheetFormula';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetFormula', SearchConfig.getSearchFields('HRM_TimesheetFormula'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetLogProvider extends exService {
	resourceKey = 'HRM_TimesheetLog';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetLog', SearchConfig.getSearchFields('HRM_TimesheetLog'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetRecordProvider extends exService {
	resourceKey = 'HRM_TimesheetRecord';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetRecord', SearchConfig.getSearchFields('HRM_TimesheetRecord'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetTemplateProvider extends exService {
	resourceKey = 'HRM_TimesheetTemplate';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetTemplate', SearchConfig.getSearchFields('HRM_TimesheetTemplate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetTemplateDetailProvider extends exService {
	resourceKey = 'HRM_TimesheetTemplateDetail';
	constructor(public commonService: CommonService) {
		super('HRM_TimesheetTemplateDetail', SearchConfig.getSearchFields('HRM_TimesheetTemplateDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_UDFProvider extends exService {
	resourceKey = 'HRM_UDF';
	constructor(public commonService: CommonService) {
		super('HRM_UDF', SearchConfig.getSearchFields('HRM_UDF'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_WorkRuleProvider extends exService {
	resourceKey = 'HRM_WorkRule';
	constructor(public commonService: CommonService) {
		super('HRM_WorkRule', SearchConfig.getSearchFields('HRM_WorkRule'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class HRM_WorkRuleGroupProvider extends exService {
	resourceKey = 'HRM_WorkRuleGroup';
	constructor(public commonService: CommonService) {
		super('HRM_WorkRuleGroup', SearchConfig.getSearchFields('HRM_WorkRuleGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_AddressSubdivisionProvider extends exService {
	resourceKey = 'LIST_AddressSubdivision';
	constructor(public commonService: CommonService) {
		super('LIST_AddressSubdivision', SearchConfig.getSearchFields('LIST_AddressSubdivision'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_BankProvider extends exService {
	resourceKey = 'LIST_Bank';
	constructor(public commonService: CommonService) {
		super('LIST_Bank', SearchConfig.getSearchFields('LIST_Bank'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_ContractTemplateProvider extends exService {
	resourceKey = 'LIST_ContractTemplate';
	constructor(public commonService: CommonService) {
		super('LIST_ContractTemplate', SearchConfig.getSearchFields('LIST_ContractTemplate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_CountryProvider extends exService {
	resourceKey = 'LIST_Country';
	constructor(public commonService: CommonService) {
		super('LIST_Country', SearchConfig.getSearchFields('LIST_Country'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_ElementOfSalaryProvider extends exService {
	resourceKey = 'LIST_ElementOfSalary';
	constructor(public commonService: CommonService) {
		super('LIST_ElementOfSalary', SearchConfig.getSearchFields('LIST_ElementOfSalary'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_GeneralProvider extends exService {
	resourceKey = 'LIST_General';
	constructor(public commonService: CommonService) {
		super('LIST_General', SearchConfig.getSearchFields('LIST_General'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class LIST_PayPeriodProvider extends exService {
	resourceKey = 'LIST_PayPeriod';
	constructor(public commonService: CommonService) {
		super('LIST_PayPeriod', SearchConfig.getSearchFields('LIST_PayPeriod'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class MR_CompetiorOrderProvider extends exService {
	resourceKey = 'MR_CompetiorOrder';
	constructor(public commonService: CommonService) {
		super('MR_CompetiorOrder', SearchConfig.getSearchFields('MR_CompetiorOrder'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class MR_TrackingCompetitorProvider extends exService {
	resourceKey = 'MR_TrackingCompetitor';
	constructor(public commonService: CommonService) {
		super('MR_TrackingCompetitor', SearchConfig.getSearchFields('MR_TrackingCompetitor'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_CategoryProvider extends exService {
	resourceKey = 'OSM_Category';
	constructor(public commonService: CommonService) {
		super('OSM_Category', SearchConfig.getSearchFields('OSM_Category'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_ChannelProvider extends exService {
	resourceKey = 'OSM_Channel';
	constructor(public commonService: CommonService) {
		super('OSM_Channel', SearchConfig.getSearchFields('OSM_Channel'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_NotificationProvider extends exService {
	resourceKey = 'OSM_Notification';
	constructor(public commonService: CommonService) {
		super('OSM_Notification', SearchConfig.getSearchFields('OSM_Notification'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_NotificationReceiverProvider extends exService {
	resourceKey = 'OSM_NotificationReceiver';
	constructor(public commonService: CommonService) {
		super('OSM_NotificationReceiver', SearchConfig.getSearchFields('OSM_NotificationReceiver'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_NotificationReceiverDeviceProvider extends exService {
	resourceKey = 'OSM_NotificationReceiverDevice';
	constructor(public commonService: CommonService) {
		super('OSM_NotificationReceiverDevice', SearchConfig.getSearchFields('OSM_NotificationReceiverDevice'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_TemplateProvider extends exService {
	resourceKey = 'OSM_Template';
	constructor(public commonService: CommonService) {
		super('OSM_Template', SearchConfig.getSearchFields('OSM_Template'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_UserSubcriptionProvider extends exService {
	resourceKey = 'OSM_UserSubcription';
	constructor(public commonService: CommonService) {
		super('OSM_UserSubcription', SearchConfig.getSearchFields('OSM_UserSubcription'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OSM_UserSubcriptionDetailProvider extends exService {
	resourceKey = 'OSM_UserSubcriptionDetail';
	constructor(public commonService: CommonService) {
		super('OSM_UserSubcriptionDetail', SearchConfig.getSearchFields('OSM_UserSubcriptionDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OST_FunctionalMatrixProvider extends exService {
	resourceKey = 'OST_FunctionalMatrix';
	constructor(public commonService: CommonService) {
		super('OST_FunctionalMatrix', SearchConfig.getSearchFields('OST_FunctionalMatrix'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OST_OfficeProvider extends exService {
	resourceKey = 'OST_Office';
	constructor(public commonService: CommonService) {
		super('OST_Office', SearchConfig.getSearchFields('OST_Office'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OST_OfficeGateProvider extends exService {
	resourceKey = 'OST_OfficeGate';
	constructor(public commonService: CommonService) {
		super('OST_OfficeGate', SearchConfig.getSearchFields('OST_OfficeGate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class OST_ValueChainProvider extends exService {
	resourceKey = 'OST_ValueChain';
	constructor(public commonService: CommonService) {
		super('OST_ValueChain', SearchConfig.getSearchFields('OST_ValueChain'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_ProjectPeopleProvider extends exService {
	resourceKey = 'PM_ProjectPeople';
	constructor(public commonService: CommonService) {
		super('PM_ProjectPeople', SearchConfig.getSearchFields('PM_ProjectPeople'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_SpaceProvider extends exService {
	resourceKey = 'PM_Space';
	constructor(public commonService: CommonService) {
		super('PM_Space', SearchConfig.getSearchFields('PM_Space'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_SpaceStatusProvider extends exService {
	resourceKey = 'PM_SpaceStatus';
	constructor(public commonService: CommonService) {
		super('PM_SpaceStatus', SearchConfig.getSearchFields('PM_SpaceStatus'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_TaskProvider extends exService {
	resourceKey = 'PM_Task';
	constructor(public commonService: CommonService) {
		super('PM_Task', SearchConfig.getSearchFields('PM_Task'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_TaskAssignmentProvider extends exService {
	resourceKey = 'PM_TaskAssignment';
	constructor(public commonService: CommonService) {
		super('PM_TaskAssignment', SearchConfig.getSearchFields('PM_TaskAssignment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_TaskLinkProvider extends exService {
	resourceKey = 'PM_TaskLink';
	constructor(public commonService: CommonService) {
		super('PM_TaskLink', SearchConfig.getSearchFields('PM_TaskLink'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_ViewProvider extends exService {
	resourceKey = 'PM_View';
	constructor(public commonService: CommonService) {
		super('PM_View', SearchConfig.getSearchFields('PM_View'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PM_WorkspaceProvider extends exService {
	resourceKey = 'PM_Workspace';
	constructor(public commonService: CommonService) {
		super('PM_Workspace', SearchConfig.getSearchFields('PM_Workspace'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_BillTableProvider extends exService {
	resourceKey = 'POS_BillTable';
	constructor(public commonService: CommonService) {
		super('POS_BillTable', SearchConfig.getSearchFields('POS_BillTable'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_CashProvider extends exService {
	resourceKey = 'POS_Cash';
	constructor(public commonService: CommonService) {
		super('POS_Cash', SearchConfig.getSearchFields('POS_Cash'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_CashHandoverProvider extends exService {
	resourceKey = 'POS_CashHandover';
	constructor(public commonService: CommonService) {
		super('POS_CashHandover', SearchConfig.getSearchFields('POS_CashHandover'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_KitchenProvider extends exService {
	resourceKey = 'POS_Kitchen';
	constructor(public commonService: CommonService) {
		super('POS_Kitchen', SearchConfig.getSearchFields('POS_Kitchen'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_LogWorkOrderProvider extends exService {
	resourceKey = 'POS_LogWorkOrder';
	constructor(public commonService: CommonService) {
		super('POS_LogWorkOrder', SearchConfig.getSearchFields('POS_LogWorkOrder'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_MemberCardPromotionProvider extends exService {
	resourceKey = 'POS_MemberCardPromotion';
	constructor(public commonService: CommonService) {
		super('POS_MemberCardPromotion', SearchConfig.getSearchFields('POS_MemberCardPromotion'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_MemoProvider extends exService {
	resourceKey = 'POS_Memo';
	constructor(public commonService: CommonService) {
		super('POS_Memo', SearchConfig.getSearchFields('POS_Memo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_MenuProvider extends exService {
	resourceKey = 'POS_Menu';
	constructor(public commonService: CommonService) {
		super('POS_Menu', SearchConfig.getSearchFields('POS_Menu'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_MenuDetailProvider extends exService {
	resourceKey = 'POS_MenuDetail';
	constructor(public commonService: CommonService) {
		super('POS_MenuDetail', SearchConfig.getSearchFields('POS_MenuDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_ShiftProvider extends exService {
	resourceKey = 'POS_Shift';
	constructor(public commonService: CommonService) {
		super('POS_Shift', SearchConfig.getSearchFields('POS_Shift'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_ShiftOrderProvider extends exService {
	resourceKey = 'POS_ShiftOrder';
	constructor(public commonService: CommonService) {
		super('POS_ShiftOrder', SearchConfig.getSearchFields('POS_ShiftOrder'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_ShiftReportProvider extends exService {
	resourceKey = 'POS_ShiftReport';
	constructor(public commonService: CommonService) {
		super('POS_ShiftReport', SearchConfig.getSearchFields('POS_ShiftReport'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_TableProvider extends exService {
	resourceKey = 'POS_Table';
	constructor(public commonService: CommonService) {
		super('POS_Table', SearchConfig.getSearchFields('POS_Table'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_TableGroupProvider extends exService {
	resourceKey = 'POS_TableGroup';
	constructor(public commonService: CommonService) {
		super('POS_TableGroup', SearchConfig.getSearchFields('POS_TableGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_TableGroupStaffProvider extends exService {
	resourceKey = 'POS_TableGroupStaff';
	constructor(public commonService: CommonService) {
		super('POS_TableGroupStaff', SearchConfig.getSearchFields('POS_TableGroupStaff'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_TerminalProvider extends exService {
	resourceKey = 'POS_Terminal';
	constructor(public commonService: CommonService) {
		super('POS_Terminal', SearchConfig.getSearchFields('POS_Terminal'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class POS_WorkOrderCoordinateProvider extends exService {
	resourceKey = 'POS_WorkOrderCoordinate';
	constructor(public commonService: CommonService) {
		super('POS_WorkOrderCoordinate', SearchConfig.getSearchFields('POS_WorkOrderCoordinate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_DealProvider extends exService {
	resourceKey = 'PR_Deal';
	constructor(public commonService: CommonService) {
		super('PR_Deal', SearchConfig.getSearchFields('PR_Deal'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_ProgramProvider extends exService {
	resourceKey = 'PR_Program';
	constructor(public commonService: CommonService) {
		super('PR_Program', SearchConfig.getSearchFields('PR_Program'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_ProgramConditionProvider extends exService {
	resourceKey = 'PR_ProgramCondition';
	constructor(public commonService: CommonService) {
		super('PR_ProgramCondition', SearchConfig.getSearchFields('PR_ProgramCondition'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_ProgramItemProvider extends exService {
	resourceKey = 'PR_ProgramItem';
	constructor(public commonService: CommonService) {
		super('PR_ProgramItem', SearchConfig.getSearchFields('PR_ProgramItem'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_ProgramPartnerProvider extends exService {
	resourceKey = 'PR_ProgramPartner';
	constructor(public commonService: CommonService) {
		super('PR_ProgramPartner', SearchConfig.getSearchFields('PR_ProgramPartner'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_ProgramRewardProvider extends exService {
	resourceKey = 'PR_ProgramReward';
	constructor(public commonService: CommonService) {
		super('PR_ProgramReward', SearchConfig.getSearchFields('PR_ProgramReward'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_ProgramVoucherProvider extends exService {
	resourceKey = 'PR_ProgramVoucher';
	constructor(public commonService: CommonService) {
		super('PR_ProgramVoucher', SearchConfig.getSearchFields('PR_ProgramVoucher'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PR_PromotionTrackingProvider extends exService {
	resourceKey = 'PR_PromotionTracking';
	constructor(public commonService: CommonService) {
		super('PR_PromotionTracking', SearchConfig.getSearchFields('PR_PromotionTracking'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_ApplyItemsReplacementProvider extends exService {
	resourceKey = 'PROD_ApplyItemsReplacement';
	constructor(public commonService: CommonService) {
		super('PROD_ApplyItemsReplacement', SearchConfig.getSearchFields('PROD_ApplyItemsReplacement'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_BillOfMaterialsProvider extends exService {
	resourceKey = 'PROD_BillOfMaterials';
	constructor(public commonService: CommonService) {
		super('PROD_BillOfMaterials', SearchConfig.getSearchFields('PROD_BillOfMaterials'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_BillOfMaterialsDetailProvider extends exService {
	resourceKey = 'PROD_BillOfMaterialsDetail';
	constructor(public commonService: CommonService) {
		super('PROD_BillOfMaterialsDetail', SearchConfig.getSearchFields('PROD_BillOfMaterialsDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_ItemInVendorProvider extends exService {
	resourceKey = 'PROD_ItemInVendor';
	constructor(public commonService: CommonService) {
		super('PROD_ItemInVendor', SearchConfig.getSearchFields('PROD_ItemInVendor'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_ItemReplacementProvider extends exService {
	resourceKey = 'PROD_ItemReplacement';
	constructor(public commonService: CommonService) {
		super('PROD_ItemReplacement', SearchConfig.getSearchFields('PROD_ItemReplacement'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_ItemReplacementGroupProvider extends exService {
	resourceKey = 'PROD_ItemReplacementGroup';
	constructor(public commonService: CommonService) {
		super('PROD_ItemReplacementGroup', SearchConfig.getSearchFields('PROD_ItemReplacementGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_ItemVendorInBranchProvider extends exService {
	resourceKey = 'PROD_ItemVendorInBranch';
	constructor(public commonService: CommonService) {
		super('PROD_ItemVendorInBranch', SearchConfig.getSearchFields('PROD_ItemVendorInBranch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPItemProvider extends exService {
	resourceKey = 'PROD_MRPItem';
	constructor(public commonService: CommonService) {
		super('PROD_MRPItem', SearchConfig.getSearchFields('PROD_MRPItem'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPPeggingProvider extends exService {
	resourceKey = 'PROD_MRPPegging';
	constructor(public commonService: CommonService) {
		super('PROD_MRPPegging', SearchConfig.getSearchFields('PROD_MRPPegging'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPPreventDocumentProvider extends exService {
	resourceKey = 'PROD_MRPPreventDocument';
	constructor(public commonService: CommonService) {
		super('PROD_MRPPreventDocument', SearchConfig.getSearchFields('PROD_MRPPreventDocument'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPRecommendationProvider extends exService {
	resourceKey = 'PROD_MRPRecommendation';
	constructor(public commonService: CommonService) {
		super('PROD_MRPRecommendation', SearchConfig.getSearchFields('PROD_MRPRecommendation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPResultProvider extends exService {
	resourceKey = 'PROD_MRPResult';
	constructor(public commonService: CommonService) {
		super('PROD_MRPResult', SearchConfig.getSearchFields('PROD_MRPResult'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPScenarioProvider extends exService {
	resourceKey = 'PROD_MRPScenario';
	constructor(public commonService: CommonService) {
		super('PROD_MRPScenario', SearchConfig.getSearchFields('PROD_MRPScenario'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_MRPWarehouseProvider extends exService {
	resourceKey = 'PROD_MRPWarehouse';
	constructor(public commonService: CommonService) {
		super('PROD_MRPWarehouse', SearchConfig.getSearchFields('PROD_MRPWarehouse'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_OrderProvider extends exService {
	resourceKey = 'PROD_Order';
	constructor(public commonService: CommonService) {
		super('PROD_Order', SearchConfig.getSearchFields('PROD_Order'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_OrderDetailProvider extends exService {
	resourceKey = 'PROD_OrderDetail';
	constructor(public commonService: CommonService) {
		super('PROD_OrderDetail', SearchConfig.getSearchFields('PROD_OrderDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PROD_SubstitutionGroupRuleProvider extends exService {
	resourceKey = 'PROD_SubstitutionGroupRule';
	constructor(public commonService: CommonService) {
		super('PROD_SubstitutionGroupRule', SearchConfig.getSearchFields('PROD_SubstitutionGroupRule'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_ItemPlanningDataProvider extends exService {
	resourceKey = 'PURCHASE_ItemPlanningData';
	constructor(public commonService: CommonService) {
		super('PURCHASE_ItemPlanningData', SearchConfig.getSearchFields('PURCHASE_ItemPlanningData'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_OrderProvider extends exService {
	resourceKey = 'PURCHASE_Order';
	constructor(public commonService: CommonService) {
		super('PURCHASE_Order', SearchConfig.getSearchFields('PURCHASE_Order'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_OrderDetailProvider extends exService {
	resourceKey = 'PURCHASE_OrderDetail';
	constructor(public commonService: CommonService) {
		super('PURCHASE_OrderDetail', SearchConfig.getSearchFields('PURCHASE_OrderDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_OrderIntervalProvider extends exService {
	resourceKey = 'PURCHASE_OrderInterval';
	constructor(public commonService: CommonService) {
		super('PURCHASE_OrderInterval', SearchConfig.getSearchFields('PURCHASE_OrderInterval'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_QuotationProvider extends exService {
	resourceKey = 'PURCHASE_Quotation';
	constructor(public commonService: CommonService) {
		super('PURCHASE_Quotation', SearchConfig.getSearchFields('PURCHASE_Quotation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_QuotationDetailProvider extends exService {
	resourceKey = 'PURCHASE_QuotationDetail';
	constructor(public commonService: CommonService) {
		super('PURCHASE_QuotationDetail', SearchConfig.getSearchFields('PURCHASE_QuotationDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_RequestProvider extends exService {
	resourceKey = 'PURCHASE_Request';
	constructor(public commonService: CommonService) {
		super('PURCHASE_Request', SearchConfig.getSearchFields('PURCHASE_Request'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class PURCHASE_RequestDetailProvider extends exService {
	resourceKey = 'PURCHASE_RequestDetail';
	constructor(public commonService: CommonService) {
		super('PURCHASE_RequestDetail', SearchConfig.getSearchFields('PURCHASE_RequestDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_ForecastProvider extends exService {
	resourceKey = 'SALE_Forecast';
	constructor(public commonService: CommonService) {
		super('SALE_Forecast', SearchConfig.getSearchFields('SALE_Forecast'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_ForecastDetailProvider extends exService {
	resourceKey = 'SALE_ForecastDetail';
	constructor(public commonService: CommonService) {
		super('SALE_ForecastDetail', SearchConfig.getSearchFields('SALE_ForecastDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_OrderProvider extends exService {
	resourceKey = 'SALE_Order';
	constructor(public commonService: CommonService) {
		super('SALE_Order', SearchConfig.getSearchFields('SALE_Order'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_OrderAdditionProvider extends exService {
	resourceKey = 'SALE_OrderAddition';
	constructor(public commonService: CommonService) {
		super('SALE_OrderAddition', SearchConfig.getSearchFields('SALE_OrderAddition'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_OrderDeductionProvider extends exService {
	resourceKey = 'SALE_OrderDeduction';
	constructor(public commonService: CommonService) {
		super('SALE_OrderDeduction', SearchConfig.getSearchFields('SALE_OrderDeduction'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_OrderDetailProvider extends exService {
	resourceKey = 'SALE_OrderDetail';
	constructor(public commonService: CommonService) {
		super('SALE_OrderDetail', SearchConfig.getSearchFields('SALE_OrderDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_QuotationProvider extends exService {
	resourceKey = 'SALE_Quotation';
	constructor(public commonService: CommonService) {
		super('SALE_Quotation', SearchConfig.getSearchFields('SALE_Quotation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SALE_QuotationDetailProvider extends exService {
	resourceKey = 'SALE_QuotationDetail';
	constructor(public commonService: CommonService) {
		super('SALE_QuotationDetail', SearchConfig.getSearchFields('SALE_QuotationDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SHIFT_TimeSheetProvider extends exService {
	resourceKey = 'SHIFT_TimeSheet';
	constructor(public commonService: CommonService) {
		super('SHIFT_TimeSheet', SearchConfig.getSearchFields('SHIFT_TimeSheet'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SHIP_ShipmentProvider extends exService {
	resourceKey = 'SHIP_Shipment';
	constructor(public commonService: CommonService) {
		super('SHIP_Shipment', SearchConfig.getSearchFields('SHIP_Shipment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SHIP_ShipmentDebtProvider extends exService {
	resourceKey = 'SHIP_ShipmentDebt';
	constructor(public commonService: CommonService) {
		super('SHIP_ShipmentDebt', SearchConfig.getSearchFields('SHIP_ShipmentDebt'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SHIP_ShipmentDetailProvider extends exService {
	resourceKey = 'SHIP_ShipmentDetail';
	constructor(public commonService: CommonService) {
		super('SHIP_ShipmentDetail', SearchConfig.getSearchFields('SHIP_ShipmentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SHIP_VehicleProvider extends exService {
	resourceKey = 'SHIP_Vehicle';
	constructor(public commonService: CommonService) {
		super('SHIP_Vehicle', SearchConfig.getSearchFields('SHIP_Vehicle'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_AccountGroupProvider extends exService {
	resourceKey = 'SYS_AccountGroup';
	constructor(public commonService: CommonService) {
		super('SYS_AccountGroup', SearchConfig.getSearchFields('SYS_AccountGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_ActionProvider extends exService {
	resourceKey = 'SYS_Action';
	constructor(public commonService: CommonService) {
		super('SYS_Action', SearchConfig.getSearchFields('SYS_Action'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_ActionAPIRunnerProvider extends exService {
	resourceKey = 'SYS_ActionAPIRunner';
	constructor(public commonService: CommonService) {
		super('SYS_ActionAPIRunner', SearchConfig.getSearchFields('SYS_ActionAPIRunner'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_APICollectionProvider extends exService {
	resourceKey = 'SYS_APICollection';
	constructor(public commonService: CommonService) {
		super('SYS_APICollection', SearchConfig.getSearchFields('SYS_APICollection'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_APIControllerProvider extends exService {
	resourceKey = 'SYS_APIController';
	constructor(public commonService: CommonService) {
		super('SYS_APIController', SearchConfig.getSearchFields('SYS_APIController'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_AppleAppRedemptionProvider extends exService {
	resourceKey = 'SYS_AppleAppRedemption';
	constructor(public commonService: CommonService) {
		super('SYS_AppleAppRedemption', SearchConfig.getSearchFields('SYS_AppleAppRedemption'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_AppsProvider extends exService {
	resourceKey = 'SYS_Apps';
	constructor(public commonService: CommonService) {
		super('SYS_Apps', SearchConfig.getSearchFields('SYS_Apps'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_BranchInGroupProvider extends exService {
	resourceKey = 'SYS_BranchInGroup';
	constructor(public commonService: CommonService) {
		super('SYS_BranchInGroup', SearchConfig.getSearchFields('SYS_BranchInGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_ConfigProvider extends exService {
	resourceKey = 'SYS_Config';
	constructor(public commonService: CommonService) {
		super('SYS_Config', SearchConfig.getSearchFields('SYS_Config'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_ConfigOptionProvider extends exService {
	resourceKey = 'SYS_ConfigOption';
	constructor(public commonService: CommonService) {
		super('SYS_ConfigOption', SearchConfig.getSearchFields('SYS_ConfigOption'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_CurrencyProvider extends exService {
	resourceKey = 'SYS_Currency';
	constructor(public commonService: CommonService) {
		super('SYS_Currency', SearchConfig.getSearchFields('SYS_Currency'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_DataPermissionListProvider extends exService {
	resourceKey = 'SYS_DataPermissionList';
	constructor(public commonService: CommonService) {
		super('SYS_DataPermissionList', SearchConfig.getSearchFields('SYS_DataPermissionList'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_ExchangeRateProvider extends exService {
	resourceKey = 'SYS_ExchangeRate';
	constructor(public commonService: CommonService) {
		super('SYS_ExchangeRate', SearchConfig.getSearchFields('SYS_ExchangeRate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_FormProvider extends exService {
	resourceKey = 'SYS_Form';
	constructor(public commonService: CommonService) {
		super('SYS_Form', SearchConfig.getSearchFields('SYS_Form'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_FormGroupProvider extends exService {
	resourceKey = 'SYS_FormGroup';
	constructor(public commonService: CommonService) {
		super('SYS_FormGroup', SearchConfig.getSearchFields('SYS_FormGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_GlobalConfigProvider extends exService {
	resourceKey = 'SYS_GlobalConfig';
	constructor(public commonService: CommonService) {
		super('SYS_GlobalConfig', SearchConfig.getSearchFields('SYS_GlobalConfig'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_IntegrationProviderProvider extends exService {
	resourceKey = 'SYS_IntegrationProvider';
	constructor(public commonService: CommonService) {
		super('SYS_IntegrationProvider', SearchConfig.getSearchFields('SYS_IntegrationProvider'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_IntegrationReferenceIdentityProvider extends exService {
	resourceKey = 'SYS_IntegrationReferenceIdentity';
	constructor(public commonService: CommonService) {
		super('SYS_IntegrationReferenceIdentity', SearchConfig.getSearchFields('SYS_IntegrationReferenceIdentity'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_LogProvider extends exService {
	resourceKey = 'SYS_Log';
	constructor(public commonService: CommonService) {
		super('SYS_Log', SearchConfig.getSearchFields('SYS_Log'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_MessageTemplateProvider extends exService {
	resourceKey = 'SYS_MessageTemplate';
	constructor(public commonService: CommonService) {
		super('SYS_MessageTemplate', SearchConfig.getSearchFields('SYS_MessageTemplate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_PermissionListProvider extends exService {
	resourceKey = 'SYS_PermissionList';
	constructor(public commonService: CommonService) {
		super('SYS_PermissionList', SearchConfig.getSearchFields('SYS_PermissionList'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_PrinterProvider extends exService {
	resourceKey = 'SYS_Printer';
	constructor(public commonService: CommonService) {
		super('SYS_Printer', SearchConfig.getSearchFields('SYS_Printer'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_RuningNoProvider extends exService {
	resourceKey = 'SYS_RuningNo';
	constructor(public commonService: CommonService) {
		super('SYS_RuningNo', SearchConfig.getSearchFields('SYS_RuningNo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_SAP_DatabasesProvider extends exService {
	resourceKey = 'SYS_SAP_Databases';
	constructor(public commonService: CommonService) {
		super('SYS_SAP_Databases', SearchConfig.getSearchFields('SYS_SAP_Databases'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_SchemaProvider extends exService {
	resourceKey = 'SYS_Schema';
	constructor(public commonService: CommonService) {
		super('SYS_Schema', SearchConfig.getSearchFields('SYS_Schema'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_SchemaDetailProvider extends exService {
	resourceKey = 'SYS_SchemaDetail';
	constructor(public commonService: CommonService) {
		super('SYS_SchemaDetail', SearchConfig.getSearchFields('SYS_SchemaDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_SegmentProvider extends exService {
	resourceKey = 'SYS_Segment';
	constructor(public commonService: CommonService) {
		super('SYS_Segment', SearchConfig.getSearchFields('SYS_Segment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_StatusProvider extends exService {
	resourceKey = 'SYS_Status';
	constructor(public commonService: CommonService) {
		super('SYS_Status', SearchConfig.getSearchFields('SYS_Status'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_SyncJobProvider extends exService {
	resourceKey = 'SYS_SyncJob';
	constructor(public commonService: CommonService) {
		super('SYS_SyncJob', SearchConfig.getSearchFields('SYS_SyncJob'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_SyncJobIdentityReferenceProvider extends exService {
	resourceKey = 'SYS_SyncJobIdentityReference';
	constructor(public commonService: CommonService) {
		super('SYS_SyncJobIdentityReference', SearchConfig.getSearchFields('SYS_SyncJobIdentityReference'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_TranslateProvider extends exService {
	resourceKey = 'SYS_Translate';
	constructor(public commonService: CommonService) {
		super('SYS_Translate', SearchConfig.getSearchFields('SYS_Translate'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_TriggerProvider extends exService {
	resourceKey = 'SYS_Trigger';
	constructor(public commonService: CommonService) {
		super('SYS_Trigger', SearchConfig.getSearchFields('SYS_Trigger'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_TriggerActionProvider extends exService {
	resourceKey = 'SYS_TriggerAction';
	constructor(public commonService: CommonService) {
		super('SYS_TriggerAction', SearchConfig.getSearchFields('SYS_TriggerAction'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_TriggerActionConfigProvider extends exService {
	resourceKey = 'SYS_TriggerActionConfig';
	constructor(public commonService: CommonService) {
		super('SYS_TriggerActionConfig', SearchConfig.getSearchFields('SYS_TriggerActionConfig'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_TriggerActionDataMappingProvider extends exService {
	resourceKey = 'SYS_TriggerActionDataMapping';
	constructor(public commonService: CommonService) {
		super('SYS_TriggerActionDataMapping', SearchConfig.getSearchFields('SYS_TriggerActionDataMapping'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_TypeProvider extends exService {
	resourceKey = 'SYS_Type';
	constructor(public commonService: CommonService) {
		super('SYS_Type', SearchConfig.getSearchFields('SYS_Type'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_UserDeviceProvider extends exService {
	resourceKey = 'SYS_UserDevice';
	constructor(public commonService: CommonService) {
		super('SYS_UserDevice', SearchConfig.getSearchFields('SYS_UserDevice'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_UserInGroupProvider extends exService {
	resourceKey = 'SYS_UserInGroup';
	constructor(public commonService: CommonService) {
		super('SYS_UserInGroup', SearchConfig.getSearchFields('SYS_UserInGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_UserSettingProvider extends exService {
	resourceKey = 'SYS_UserSetting';
	constructor(public commonService: CommonService) {
		super('SYS_UserSetting', SearchConfig.getSearchFields('SYS_UserSetting'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_UserVoiceProvider extends exService {
	resourceKey = 'SYS_UserVoice';
	constructor(public commonService: CommonService) {
		super('SYS_UserVoice', SearchConfig.getSearchFields('SYS_UserVoice'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class SYS_VeifyPhoneNumberProvider extends exService {
	resourceKey = 'SYS_VeifyPhoneNumber';
	constructor(public commonService: CommonService) {
		super('SYS_VeifyPhoneNumber', SearchConfig.getSearchFields('SYS_VeifyPhoneNumber'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class TRACK_LinkProvider extends exService {
	resourceKey = 'TRACK_Link';
	constructor(public commonService: CommonService) {
		super('TRACK_Link', SearchConfig.getSearchFields('TRACK_Link'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class TRACK_LinkLogProvider extends exService {
	resourceKey = 'TRACK_LinkLog';
	constructor(public commonService: CommonService) {
		super('TRACK_LinkLog', SearchConfig.getSearchFields('TRACK_LinkLog'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VersionProvider extends exService {
	resourceKey = 'Version';
	constructor(public commonService: CommonService) {
		super('Version', SearchConfig.getSearchFields('Version'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_CameraProvider extends exService {
	resourceKey = 'VMS_Camera';
	constructor(public commonService: CommonService) {
		super('VMS_Camera', SearchConfig.getSearchFields('VMS_Camera'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_CameraPermissionProvider extends exService {
	resourceKey = 'VMS_CameraPermission';
	constructor(public commonService: CommonService) {
		super('VMS_CameraPermission', SearchConfig.getSearchFields('VMS_CameraPermission'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_EdgeNodeProvider extends exService {
	resourceKey = 'VMS_EdgeNode';
	constructor(public commonService: CommonService) {
		super('VMS_EdgeNode', SearchConfig.getSearchFields('VMS_EdgeNode'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_EventProvider extends exService {
	resourceKey = 'VMS_Event';
	constructor(public commonService: CommonService) {
		super('VMS_Event', SearchConfig.getSearchFields('VMS_Event'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_NvrDeviceProvider extends exService {
	resourceKey = 'VMS_NvrDevice';
	constructor(public commonService: CommonService) {
		super('VMS_NvrDevice', SearchConfig.getSearchFields('VMS_NvrDevice'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_PersonProvider extends exService {
	resourceKey = 'VMS_Person';
	constructor(public commonService: CommonService) {
		super('VMS_Person', SearchConfig.getSearchFields('VMS_Person'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_PersonFaceVectorProvider extends exService {
	resourceKey = 'VMS_PersonFaceVector';
	constructor(public commonService: CommonService) {
		super('VMS_PersonFaceVector', SearchConfig.getSearchFields('VMS_PersonFaceVector'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_PersonPhotoProvider extends exService {
	resourceKey = 'VMS_PersonPhoto';
	constructor(public commonService: CommonService) {
		super('VMS_PersonPhoto', SearchConfig.getSearchFields('VMS_PersonPhoto'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class VMS_PersonVisitProvider extends exService {
	resourceKey = 'VMS_PersonVisit';
	constructor(public commonService: CommonService) {
		super('VMS_PersonVisit', SearchConfig.getSearchFields('VMS_PersonVisit'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WEB_CategoryProvider extends exService {
	resourceKey = 'WEB_Category';
	constructor(public commonService: CommonService) {
		super('WEB_Category', SearchConfig.getSearchFields('WEB_Category'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WEB_ContentProvider extends exService {
	resourceKey = 'WEB_Content';
	constructor(public commonService: CommonService) {
		super('WEB_Content', SearchConfig.getSearchFields('WEB_Content'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WEB_Content_TagProvider extends exService {
	resourceKey = 'WEB_Content_Tag';
	constructor(public commonService: CommonService) {
		super('WEB_Content_Tag', SearchConfig.getSearchFields('WEB_Content_Tag'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WEB_ContentInCategoryProvider extends exService {
	resourceKey = 'WEB_ContentInCategory';
	constructor(public commonService: CommonService) {
		super('WEB_ContentInCategory', SearchConfig.getSearchFields('WEB_ContentInCategory'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WEB_TagProvider extends exService {
	resourceKey = 'WEB_Tag';
	constructor(public commonService: CommonService) {
		super('WEB_Tag', SearchConfig.getSearchFields('WEB_Tag'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_AdjustmentProvider extends exService {
	resourceKey = 'WMS_Adjustment';
	constructor(public commonService: CommonService) {
		super('WMS_Adjustment', SearchConfig.getSearchFields('WMS_Adjustment'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_AdjustmentDetailProvider extends exService {
	resourceKey = 'WMS_AdjustmentDetail';
	constructor(public commonService: CommonService) {
		super('WMS_AdjustmentDetail', SearchConfig.getSearchFields('WMS_AdjustmentDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_AllocationStrategyProvider extends exService {
	resourceKey = 'WMS_AllocationStrategy';
	constructor(public commonService: CommonService) {
		super('WMS_AllocationStrategy', SearchConfig.getSearchFields('WMS_AllocationStrategy'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CarrierProvider extends exService {
	resourceKey = 'WMS_Carrier';
	constructor(public commonService: CommonService) {
		super('WMS_Carrier', SearchConfig.getSearchFields('WMS_Carrier'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CartonProvider extends exService {
	resourceKey = 'WMS_Carton';
	constructor(public commonService: CommonService) {
		super('WMS_Carton', SearchConfig.getSearchFields('WMS_Carton'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CartonGroupProvider extends exService {
	resourceKey = 'WMS_CartonGroup';
	constructor(public commonService: CommonService) {
		super('WMS_CartonGroup', SearchConfig.getSearchFields('WMS_CartonGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountProvider extends exService {
	resourceKey = 'WMS_CycleCount';
	constructor(public commonService: CommonService) {
		super('WMS_CycleCount', SearchConfig.getSearchFields('WMS_CycleCount'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountDetailProvider extends exService {
	resourceKey = 'WMS_CycleCountDetail';
	constructor(public commonService: CommonService) {
		super('WMS_CycleCountDetail', SearchConfig.getSearchFields('WMS_CycleCountDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountDeterminationProvider extends exService {
	resourceKey = 'WMS_CycleCountDetermination';
	constructor(public commonService: CommonService) {
		super('WMS_CycleCountDetermination', SearchConfig.getSearchFields('WMS_CycleCountDetermination'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountDeterminationDetailProvider extends exService {
	resourceKey = 'WMS_CycleCountDeterminationDetail';
	constructor(public commonService: CommonService) {
		super('WMS_CycleCountDeterminationDetail', SearchConfig.getSearchFields('WMS_CycleCountDeterminationDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountTaskProvider extends exService {
	resourceKey = 'WMS_CycleCountTask';
	constructor(public commonService: CommonService) {
		super('WMS_CycleCountTask', SearchConfig.getSearchFields('WMS_CycleCountTask'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountTaskDetailProvider extends exService {
	resourceKey = 'WMS_CycleCountTaskDetail';
	constructor(public commonService: CommonService) {
		super('WMS_CycleCountTaskDetail', SearchConfig.getSearchFields('WMS_CycleCountTaskDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemProvider extends exService {
	resourceKey = 'WMS_Item';
	constructor(public commonService: CommonService) {
		super('WMS_Item', SearchConfig.getSearchFields('WMS_Item'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemBalanceProvider extends exService {
	resourceKey = 'WMS_ItemBalance';
	constructor(public commonService: CommonService) {
		super('WMS_ItemBalance', SearchConfig.getSearchFields('WMS_ItemBalance'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemGroupProvider extends exService {
	resourceKey = 'WMS_ItemGroup';
	constructor(public commonService: CommonService) {
		super('WMS_ItemGroup', SearchConfig.getSearchFields('WMS_ItemGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemGroupAccountInBranchProvider extends exService {
	resourceKey = 'WMS_ItemGroupAccountInBranch';
	constructor(public commonService: CommonService) {
		super('WMS_ItemGroupAccountInBranch', SearchConfig.getSearchFields('WMS_ItemGroupAccountInBranch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemInBranchProvider extends exService {
	resourceKey = 'WMS_ItemInBranch';
	constructor(public commonService: CommonService) {
		super('WMS_ItemInBranch', SearchConfig.getSearchFields('WMS_ItemInBranch'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemInLocationProvider extends exService {
	resourceKey = 'WMS_ItemInLocation';
	constructor(public commonService: CommonService) {
		super('WMS_ItemInLocation', SearchConfig.getSearchFields('WMS_ItemInLocation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemInWarehouseConfigProvider extends exService {
	resourceKey = 'WMS_ItemInWarehouseConfig';
	constructor(public commonService: CommonService) {
		super('WMS_ItemInWarehouseConfig', SearchConfig.getSearchFields('WMS_ItemInWarehouseConfig'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ItemUoMProvider extends exService {
	resourceKey = 'WMS_ItemUoM';
	constructor(public commonService: CommonService) {
		super('WMS_ItemUoM', SearchConfig.getSearchFields('WMS_ItemUoM'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_LicencePlateNumberProvider extends exService {
	resourceKey = 'WMS_LicencePlateNumber';
	constructor(public commonService: CommonService) {
		super('WMS_LicencePlateNumber', SearchConfig.getSearchFields('WMS_LicencePlateNumber'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_LocationProvider extends exService {
	resourceKey = 'WMS_Location';
	constructor(public commonService: CommonService) {
		super('WMS_Location', SearchConfig.getSearchFields('WMS_Location'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_LotProvider extends exService {
	resourceKey = 'WMS_Lot';
	constructor(public commonService: CommonService) {
		super('WMS_Lot', SearchConfig.getSearchFields('WMS_Lot'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_LotAttributeProvider extends exService {
	resourceKey = 'WMS_LotAttribute';
	constructor(public commonService: CommonService) {
		super('WMS_LotAttribute', SearchConfig.getSearchFields('WMS_LotAttribute'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_LotLPNLocationProvider extends exService {
	resourceKey = 'WMS_LotLPNLocation';
	constructor(public commonService: CommonService) {
		super('WMS_LotLPNLocation', SearchConfig.getSearchFields('WMS_LotLPNLocation'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_OutboundOrderProvider extends exService {
	resourceKey = 'WMS_OutboundOrder';
	constructor(public commonService: CommonService) {
		super('WMS_OutboundOrder', SearchConfig.getSearchFields('WMS_OutboundOrder'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_OutboundOrderDetailProvider extends exService {
	resourceKey = 'WMS_OutboundOrderDetail';
	constructor(public commonService: CommonService) {
		super('WMS_OutboundOrderDetail', SearchConfig.getSearchFields('WMS_OutboundOrderDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_OutboundTagProvider extends exService {
	resourceKey = 'WMS_OutboundTag';
	constructor(public commonService: CommonService) {
		super('WMS_OutboundTag', SearchConfig.getSearchFields('WMS_OutboundTag'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PackingProvider extends exService {
	resourceKey = 'WMS_Packing';
	constructor(public commonService: CommonService) {
		super('WMS_Packing', SearchConfig.getSearchFields('WMS_Packing'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PackingDetailProvider extends exService {
	resourceKey = 'WMS_PackingDetail';
	constructor(public commonService: CommonService) {
		super('WMS_PackingDetail', SearchConfig.getSearchFields('WMS_PackingDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PickingProvider extends exService {
	resourceKey = 'WMS_Picking';
	constructor(public commonService: CommonService) {
		super('WMS_Picking', SearchConfig.getSearchFields('WMS_Picking'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PickingDetailProvider extends exService {
	resourceKey = 'WMS_PickingDetail';
	constructor(public commonService: CommonService) {
		super('WMS_PickingDetail', SearchConfig.getSearchFields('WMS_PickingDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PriceListProvider extends exService {
	resourceKey = 'WMS_PriceList';
	constructor(public commonService: CommonService) {
		super('WMS_PriceList', SearchConfig.getSearchFields('WMS_PriceList'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PriceListDetailProvider extends exService {
	resourceKey = 'WMS_PriceListDetail';
	constructor(public commonService: CommonService) {
		super('WMS_PriceListDetail', SearchConfig.getSearchFields('WMS_PriceListDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PriceListVersionProvider extends exService {
	resourceKey = 'WMS_PriceListVersion';
	constructor(public commonService: CommonService) {
		super('WMS_PriceListVersion', SearchConfig.getSearchFields('WMS_PriceListVersion'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PriceListVersionDetailProvider extends exService {
	resourceKey = 'WMS_PriceListVersionDetail';
	constructor(public commonService: CommonService) {
		super('WMS_PriceListVersionDetail', SearchConfig.getSearchFields('WMS_PriceListVersionDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PutawayStrategyProvider extends exService {
	resourceKey = 'WMS_PutawayStrategy';
	constructor(public commonService: CommonService) {
		super('WMS_PutawayStrategy', SearchConfig.getSearchFields('WMS_PutawayStrategy'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_PutawayStrategyDetailProvider extends exService {
	resourceKey = 'WMS_PutawayStrategyDetail';
	constructor(public commonService: CommonService) {
		super('WMS_PutawayStrategyDetail', SearchConfig.getSearchFields('WMS_PutawayStrategyDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ReceiptProvider extends exService {
	resourceKey = 'WMS_Receipt';
	constructor(public commonService: CommonService) {
		super('WMS_Receipt', SearchConfig.getSearchFields('WMS_Receipt'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ReceiptDetailProvider extends exService {
	resourceKey = 'WMS_ReceiptDetail';
	constructor(public commonService: CommonService) {
		super('WMS_ReceiptDetail', SearchConfig.getSearchFields('WMS_ReceiptDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ReceiptPalletizationProvider extends exService {
	resourceKey = 'WMS_ReceiptPalletization';
	constructor(public commonService: CommonService) {
		super('WMS_ReceiptPalletization', SearchConfig.getSearchFields('WMS_ReceiptPalletization'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ShippingProvider extends exService {
	resourceKey = 'WMS_Shipping';
	constructor(public commonService: CommonService) {
		super('WMS_Shipping', SearchConfig.getSearchFields('WMS_Shipping'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ShippingDetailProvider extends exService {
	resourceKey = 'WMS_ShippingDetail';
	constructor(public commonService: CommonService) {
		super('WMS_ShippingDetail', SearchConfig.getSearchFields('WMS_ShippingDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_StorerProvider extends exService {
	resourceKey = 'WMS_Storer';
	constructor(public commonService: CommonService) {
		super('WMS_Storer', SearchConfig.getSearchFields('WMS_Storer'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_StorerConfigProvider extends exService {
	resourceKey = 'WMS_StorerConfig';
	constructor(public commonService: CommonService) {
		super('WMS_StorerConfig', SearchConfig.getSearchFields('WMS_StorerConfig'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_TaskDispatchStrategyProvider extends exService {
	resourceKey = 'WMS_TaskDispatchStrategy';
	constructor(public commonService: CommonService) {
		super('WMS_TaskDispatchStrategy', SearchConfig.getSearchFields('WMS_TaskDispatchStrategy'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_TaskDispatchStrategyDetailProvider extends exService {
	resourceKey = 'WMS_TaskDispatchStrategyDetail';
	constructor(public commonService: CommonService) {
		super('WMS_TaskDispatchStrategyDetail', SearchConfig.getSearchFields('WMS_TaskDispatchStrategyDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_TransactionProvider extends exService {
	resourceKey = 'WMS_Transaction';
	constructor(public commonService: CommonService) {
		super('WMS_Transaction', SearchConfig.getSearchFields('WMS_Transaction'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_UoMProvider extends exService {
	resourceKey = 'WMS_UoM';
	constructor(public commonService: CommonService) {
		super('WMS_UoM', SearchConfig.getSearchFields('WMS_UoM'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_UoMGroupProvider extends exService {
	resourceKey = 'WMS_UoMGroup';
	constructor(public commonService: CommonService) {
		super('WMS_UoMGroup', SearchConfig.getSearchFields('WMS_UoMGroup'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_VendorProvider extends exService {
	resourceKey = 'WMS_Vendor';
	constructor(public commonService: CommonService) {
		super('WMS_Vendor', SearchConfig.getSearchFields('WMS_Vendor'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_WarehouseInfoProvider extends exService {
	resourceKey = 'WMS_WarehouseInfo';
	constructor(public commonService: CommonService) {
		super('WMS_WarehouseInfo', SearchConfig.getSearchFields('WMS_WarehouseInfo'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_WavePlanningProvider extends exService {
	resourceKey = 'WMS_WavePlanning';
	constructor(public commonService: CommonService) {
		super('WMS_WavePlanning', SearchConfig.getSearchFields('WMS_WavePlanning'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class WMS_ZoneProvider extends exService {
	resourceKey = 'WMS_Zone';
	constructor(public commonService: CommonService) {
		super('WMS_Zone', SearchConfig.getSearchFields('WMS_Zone'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class vw_SYS_LogProvider extends exService {
	resourceKey = 'vw_SYS_Log';
	constructor(public commonService: CommonService) {
		super('vw_SYS_Log', SearchConfig.getSearchFields('vw_SYS_Log'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class vw_SYS_LogDetailProvider extends exService {
	resourceKey = 'vw_SYS_LogDetail';
	constructor(public commonService: CommonService) {
		super('vw_SYS_LogDetail', SearchConfig.getSearchFields('vw_SYS_LogDetail'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class vw_SYS_SyncJobProvider extends exService {
	resourceKey = 'vw_SYS_SyncJob';
	constructor(public commonService: CommonService) {
		super('vw_SYS_SyncJob', SearchConfig.getSearchFields('vw_SYS_SyncJob'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class vw_SYS_TrackingProvider extends exService {
	resourceKey = 'vw_SYS_Tracking';
	constructor(public commonService: CommonService) {
		super('vw_SYS_Tracking', SearchConfig.getSearchFields('vw_SYS_Tracking'), commonService);
	}
}

@Injectable({ providedIn: 'root' })
export class vw_WMS_LotLocLPNProvider extends exService {
	resourceKey = 'vw_WMS_LotLocLPN';
	constructor(public commonService: CommonService) {
		super('vw_WMS_LotLocLPN', SearchConfig.getSearchFields('vw_WMS_LotLocLPN'), commonService);
	}
}

//import { AC_APInvoiceProvider, AC_APInvoiceDetailProvider, AC_ARInvoiceProvider, AC_ARInvoiceContentProvider, AC_ARInvoiceDetailProvider, AC_ARInvoiceSODetailProvider, AC_CaseProvider, AC_JournalEntryProvider, AC_JournalEntryRowProvider, AC_PeriodCategoryProvider, AC_PostingPeriodProvider, APPROVAL_ApprovalRuleProvider, APPROVAL_ApprovalRuleApproverProvider, APPROVAL_ChangelogProvider, APPROVAL_CommentProvider, APPROVAL_NotificationProvider, APPROVAL_RequestProvider, APPROVAL_RequestApproverProvider, APPROVAL_TemplateProvider, BANK_AccountProvider, BANK_IncomingPaymentProvider, BANK_IncomingPaymentDetailProvider, BANK_OutgoingPaymentProvider, BANK_OutgoingPaymentDetailProvider, BANK_PaymentTermProvider, BANK_StatementMatchingCriteriaProvider, BANK_TransactionProvider, BC_RevenueExpenditureComponentProvider, BC_RevenueExpenditureRefCodeProvider, BI_CSVDataProvider, BI_Daily_BalanceProvider, BI_Daily_DebtProvider, BI_Daily_GeneralProvider, BI_Daily_RevenueProvider, BI_Daily_RevenueExpenditure1Provider, BI_Daily_RevenueExpenditure2Provider, BI_DashboardProvider, BI_DashboardDetailProvider, BI_Finance_BalanceSheetCategoryProvider, BI_Finance_BalanceSheetsProvider, BI_Finance_CashFlowProvider, BI_Finance_IncomeStatementProvider, BI_Finance_ManagementProvider, BI_HRM_PayrollPerBranchProvider, BI_Operating_MarketResearchProvider, BI_OppotunityProvider, BI_ReportProvider, BI_ReportTemplateProvider, BI_ReportTemplateDetailProvider, BP_PartnerProvider, BRA_BranchProvider, BSC_RevenueTargetProvider, CRM_ActivityProvider, CRM_AttendanceProvider, CRM_BrandProvider, CRM_BusinessPartnerGroupProvider, CRM_CampaignProvider, CRM_CampaignMemberProvider, CRM_ConfigProvider, CRM_ContactProvider, CRM_ContactReferenceProvider, CRM_ContactUDFProvider, CRM_ContractProvider, CRM_CustomerProvider, CRM_HallProvider, CRM_HallBookingProvider, CRM_LeadProvider, CRM_MemberCardProvider, CRM_MembershipLoyaltyProvider, CRM_MembershipLoyaltyHistoryProvider, CRM_OpportunityProvider, CRM_OpportunityStageHistoryProvider, CRM_OutletsProvider, CRM_PartnerAddressProvider, CRM_PartnerBankAccountProvider, CRM_PartnerTaxInfoProvider, CRM_PersonInfoProvider, CRM_PipelineProvider, CRM_PipelineRuleProvider, CRM_PipelineStageProvider, CRM_PipelineStageTaskProvider, CRM_PolBenefitProvider, CRM_PolLevelProvider, CRM_PolLevelBenefitProvider, CRM_PolLevelGroupProvider, CRM_PolLevelGroupBrandProvider, CRM_PolLoyaltyProvider, CRM_QuotationProvider, CRM_RewardProvider, CRM_RewardCategoryProvider, CRM_RouteProvider, CRM_RouteDetailProvider, CRM_VoucherProvider, DCM_CollectionProvider, DCM_CollectionDataProvider, DCM_CollectionDataCommentProvider, DCM_CollectionDataLogProvider, DCM_CommentProvider, DCM_DataDictionaryProvider, DCM_DataTypeProvider, DCM_PageProvider, DCM_ProjectProvider, DCM_ProjectPersonProvider, DM_PR_ProgramItemProvider, FINANCE_CostCenterProvider, FINANCE_GeneralLedgerProvider, FINANCE_TaxDefinitionProvider, HRM_ContractTemplateProvider, HRM_DataDictionaryProvider, HRM_DeductionOnSalaryProvider, HRM_LeaveTypeProvider, HRM_OpenScheduleProvider, HRM_PayrollElementProvider, HRM_PayrollPaySheetMasterProvider, HRM_PayrollPaySheetMasterSalaryDecisionProvider, HRM_PayrollTemplateProvider, HRM_PayrollTemplateDetailProvider, HRM_PersonalIncomePaymentProcessProvider, HRM_PolBenefitProvider, HRM_PolBenefitDetailProvider, HRM_PolEmployeeProvider, HRM_PolicyHolidayProvider, HRM_PolicyPaidTimeOffProvider, HRM_PolicyPaidTimeOffGrantsByLengthOfServicesProvider, HRM_PolInsuranceProvider, HRM_PolInsuranceDetailProvider, HRM_PolOvertimeProvider, HRM_PolOvertimeRateProvider, HRM_PolOverTimeRateApplyForBranchProvider, HRM_PolSalaryProvider, HRM_PolTaxProvider, HRM_ShiftProvider, HRM_ShiftInTimesheetProvider, HRM_StaffProvider, HRM_Staff_CLApprovalProvider, HRM_Staff_ConcurrentPositionProvider, HRM_StaffAcademicLevelProvider, HRM_StaffAddressProvider, HRM_StaffAgreementProvider, HRM_StaffAgreementDetailProvider, HRM_StaffAllowanceProvider, HRM_StaffAnotherSkillProvider, HRM_StaffBankProvider, HRM_StaffBasicInfoProvider, HRM_StaffBounusOnSalaryProvider, HRM_StaffCompulsoryInsuranceProvider, HRM_StaffConcurrentPositionProvider, HRM_StaffConcurrentProbationryPositionProvider, HRM_StaffContractProvider, HRM_StaffCurrentWorkingProvider, HRM_StaffDeductionOnSalaryProvider, HRM_StaffEnrollmentProvider, HRM_StaffEnrollmentDetailProvider, HRM_StaffFamilyProvider, HRM_StaffForeignLanguageProvider, HRM_StaffIdentityCardAndPITProvider, HRM_StaffInsurancePaymentProcessProvider, HRM_StaffInternetAccountProvider, HRM_StaffLaborContractProvider, HRM_StaffLearningProcessProvider, HRM_StaffLeaveBalanceHistoryProvider, HRM_StaffOvertimeRequestProvider, HRM_StaffPayrollProvider, HRM_StaffPayrollConfigProvider, HRM_StaffPhoneProvider, HRM_StaffPolBenefitEnrollmentProvider, HRM_StaffPolBenefitEnrollmentDetailProvider, HRM_StaffPolEmployeeDecisionProvider, HRM_StaffPolEmployeeDecisionDetailProvider, HRM_StaffPolInsuranceEnrollmentProvider, HRM_StaffPolInsuranceEnrollmentDetailProvider, HRM_StaffPTOEnrollmentProvider, HRM_StaffRecordOvertimeProvider, HRM_StaffRecordPayrollProvider, HRM_StaffRecruitmentInfoProvider, HRM_StaffResignationInfoProvider, HRM_StaffSalaryDecisionProvider, HRM_StaffScheduleProvider, HRM_StaffSpecializedFieldProvider, HRM_StaffSpecializedSkillProvider, HRM_StaffStaffAndFamilyJobProvider, HRM_StaffTimeOffProvider, HRM_StaffTimeOffRequestProvider, HRM_StaffTimesheetEnrollmentProvider, HRM_StaffTrainingProcessProvider, HRM_StaffTrainingProcessSkillProvider, HRM_StaffUDFProvider, HRM_StaffWelfareProvider, HRM_StaffWorkExperienceProvider, HRM_StaffWorkingDiaryProvider, HRM_StaffWorkRuleViolationProvider, HRM_TimesheetProvider, HRM_TimesheetAndHolidayProvider, HRM_TimesheetCheckInCodeProvider, HRM_TimesheetCycleProvider, HRM_TimesheetCycleDetailProvider, HRM_TimesheetFormulaProvider, HRM_TimesheetLogProvider, HRM_TimesheetRecordProvider, HRM_TimesheetTemplateProvider, HRM_TimesheetTemplateDetailProvider, HRM_UDFProvider, HRM_WorkRuleProvider, HRM_WorkRuleGroupProvider, LIST_AddressSubdivisionProvider, LIST_BankProvider, LIST_ContractTemplateProvider, LIST_CountryProvider, LIST_ElementOfSalaryProvider, LIST_GeneralProvider, LIST_PayPeriodProvider, MR_CompetiorOrderProvider, MR_TrackingCompetitorProvider, OSM_CategoryProvider, OSM_ChannelProvider, OSM_NotificationProvider, OSM_NotificationReceiverProvider, OSM_NotificationReceiverDeviceProvider, OSM_TemplateProvider, OSM_UserSubcriptionProvider, OSM_UserSubcriptionDetailProvider, OST_FunctionalMatrixProvider, OST_OfficeProvider, OST_OfficeGateProvider, OST_ValueChainProvider, PM_ProjectPeopleProvider, PM_SpaceProvider, PM_SpaceStatusProvider, PM_TaskProvider, PM_TaskAssignmentProvider, PM_TaskLinkProvider, PM_ViewProvider, PM_WorkspaceProvider, POS_BillTableProvider, POS_CashProvider, POS_CashHandoverProvider, POS_KitchenProvider, POS_LogWorkOrderProvider, POS_MemberCardPromotionProvider, POS_MemoProvider, POS_MenuProvider, POS_MenuDetailProvider, POS_ShiftProvider, POS_ShiftOrderProvider, POS_ShiftReportProvider, POS_TableProvider, POS_TableGroupProvider, POS_TableGroupStaffProvider, POS_TerminalProvider, POS_WorkOrderCoordinateProvider, PR_DealProvider, PR_ProgramProvider, PR_ProgramConditionProvider, PR_ProgramItemProvider, PR_ProgramPartnerProvider, PR_ProgramRewardProvider, PR_ProgramVoucherProvider, PR_PromotionTrackingProvider, PROD_ApplyItemsReplacementProvider, PROD_BillOfMaterialsProvider, PROD_BillOfMaterialsDetailProvider, PROD_ItemInVendorProvider, PROD_ItemReplacementProvider, PROD_ItemReplacementGroupProvider, PROD_ItemVendorInBranchProvider, PROD_MRPItemProvider, PROD_MRPPeggingProvider, PROD_MRPPreventDocumentProvider, PROD_MRPRecommendationProvider, PROD_MRPResultProvider, PROD_MRPScenarioProvider, PROD_MRPWarehouseProvider, PROD_OrderProvider, PROD_OrderDetailProvider, PROD_SubstitutionGroupRuleProvider, PURCHASE_ItemPlanningDataProvider, PURCHASE_OrderProvider, PURCHASE_OrderDetailProvider, PURCHASE_OrderIntervalProvider, PURCHASE_QuotationProvider, PURCHASE_QuotationDetailProvider, PURCHASE_RequestProvider, PURCHASE_RequestDetailProvider, SALE_ForecastProvider, SALE_ForecastDetailProvider, SALE_OrderProvider, SALE_OrderAdditionProvider, SALE_OrderDeductionProvider, SALE_OrderDetailProvider, SALE_QuotationProvider, SALE_QuotationDetailProvider, SHIFT_TimeSheetProvider, SHIP_ShipmentProvider, SHIP_ShipmentDebtProvider, SHIP_ShipmentDetailProvider, SHIP_VehicleProvider, SYS_AccountGroupProvider, SYS_ActionProvider, SYS_ActionAPIRunnerProvider, SYS_APICollectionProvider, SYS_APIControllerProvider, SYS_AppleAppRedemptionProvider, SYS_AppsProvider, SYS_BranchInGroupProvider, SYS_ConfigProvider, SYS_ConfigOptionProvider, SYS_CurrencyProvider, SYS_DataPermissionListProvider, SYS_ExchangeRateProvider, SYS_FormProvider, SYS_FormGroupProvider, SYS_GlobalConfigProvider, SYS_IntegrationProviderProvider, SYS_IntegrationReferenceIdentityProvider, SYS_LogProvider, SYS_MessageTemplateProvider, SYS_PermissionListProvider, SYS_PrinterProvider, SYS_RuningNoProvider, SYS_SAP_DatabasesProvider, SYS_SchemaProvider, SYS_SchemaDetailProvider, SYS_SegmentProvider, SYS_StatusProvider, SYS_SyncJobProvider, SYS_SyncJobIdentityReferenceProvider, SYS_TranslateProvider, SYS_TriggerProvider, SYS_TriggerActionProvider, SYS_TriggerActionConfigProvider, SYS_TriggerActionDataMappingProvider, SYS_TypeProvider, SYS_UserDeviceProvider, SYS_UserInGroupProvider, SYS_UserSettingProvider, SYS_UserVoiceProvider, SYS_VeifyPhoneNumberProvider, TRACK_LinkProvider, TRACK_LinkLogProvider, VersionProvider, VMS_CameraProvider, VMS_CameraPermissionProvider, VMS_EdgeNodeProvider, VMS_EventProvider, VMS_NvrDeviceProvider, VMS_PersonProvider, VMS_PersonFaceVectorProvider, VMS_PersonPhotoProvider, VMS_PersonVisitProvider, WEB_CategoryProvider, WEB_ContentProvider, WEB_Content_TagProvider, WEB_ContentInCategoryProvider, WEB_TagProvider, WMS_AdjustmentProvider, WMS_AdjustmentDetailProvider, WMS_AllocationStrategyProvider, WMS_CarrierProvider, WMS_CartonProvider, WMS_CartonGroupProvider, WMS_CycleCountProvider, WMS_CycleCountDetailProvider, WMS_CycleCountDeterminationProvider, WMS_CycleCountDeterminationDetailProvider, WMS_CycleCountTaskProvider, WMS_CycleCountTaskDetailProvider, WMS_ItemProvider, WMS_ItemBalanceProvider, WMS_ItemGroupProvider, WMS_ItemGroupAccountInBranchProvider, WMS_ItemInBranchProvider, WMS_ItemInLocationProvider, WMS_ItemInWarehouseConfigProvider, WMS_ItemUoMProvider, WMS_LicencePlateNumberProvider, WMS_LocationProvider, WMS_LotProvider, WMS_LotAttributeProvider, WMS_LotLPNLocationProvider, WMS_OutboundOrderProvider, WMS_OutboundOrderDetailProvider, WMS_OutboundTagProvider, WMS_PackingProvider, WMS_PackingDetailProvider, WMS_PickingProvider, WMS_PickingDetailProvider, WMS_PriceListProvider, WMS_PriceListDetailProvider, WMS_PriceListVersionProvider, WMS_PriceListVersionDetailProvider, WMS_PutawayStrategyProvider, WMS_PutawayStrategyDetailProvider, WMS_ReceiptProvider, WMS_ReceiptDetailProvider, WMS_ReceiptPalletizationProvider, WMS_ShippingProvider, WMS_ShippingDetailProvider, WMS_StorerProvider, WMS_StorerConfigProvider, WMS_TaskDispatchStrategyProvider, WMS_TaskDispatchStrategyDetailProvider, WMS_TransactionProvider, WMS_UoMProvider, WMS_UoMGroupProvider, WMS_VendorProvider, WMS_WarehouseInfoProvider, WMS_WavePlanningProvider, WMS_ZoneProvider, vw_SYS_LogProvider, vw_SYS_LogDetailProvider, vw_SYS_SyncJobProvider, vw_SYS_TrackingProvider, vw_WMS_LotLocLPNProvider } from './services/static/services.service';
