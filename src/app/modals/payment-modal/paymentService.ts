import { Injectable } from '@angular/core';
import { BANK_IncomingPaymentService } from 'src/app/pages/ACCOUNTANT/.services/bank-incoming-payment.service';
import { EnvService } from 'src/app/services/core/env.service';

@Injectable({ providedIn: 'root' })
export class PaymentService {
	constructor(
		private incomingPaymentService: BANK_IncomingPaymentService,
		private env: EnvService
	) {}

	getEDCCConnection() {
		return this.incomingPaymentService.getEDCCConnection().catch((err) => {
			this.env.showMessage(err?.error?.ExceptionMessage, 'danger');
			return null;
		});
	}

	postEDCCSale(payment: any) {
		return this.incomingPaymentService.postEDCCSale(payment).catch((err) => {
			this.env.showMessage(err?.error?.ExceptionMessage, 'danger');
			return null;
		});
	}
}