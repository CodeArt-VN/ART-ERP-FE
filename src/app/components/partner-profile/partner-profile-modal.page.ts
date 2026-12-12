import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { ModalController } from '@ionic/angular/lazy';
import { PartnerProfileExtraAction } from './partner-profile.util';

@Component({
	selector: 'app-partner-profile-modal',
	templateUrl: './partner-profile-modal.page.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class PartnerProfileModalPage {
	@Input() contactId: number;
	@Input() contact: any;
	@Input() extraActions: PartnerProfileExtraAction[] = [];

	constructor(private modalCtrl: ModalController) {}

	close(): void {
		this.modalCtrl.dismiss(null, 'close');
	}

	onAction(payload: { code: string; contact: any }): void {
		if (payload?.code === 'open-partner') {
			this.modalCtrl.dismiss(payload, 'action');
		}
	}
}
