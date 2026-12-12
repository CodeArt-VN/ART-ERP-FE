import { Injectable } from '@angular/core';
import { PopoverController } from '@ionic/angular/lazy';
import { PartnerProfilePopoverComponent } from './partner-profile-popover.component';
import { PartnerProfileExtraAction } from './partner-profile.util';

export interface PartnerProfileOpenOptions {
	contactId?: number;
	contact?: any;
	extraActions?: PartnerProfileExtraAction[];
	/** Open already expanded inside the same popover (no separate modal). */
	layout?: 'collapsed' | 'expanded';
}

/**
 * Shared partner (CRM_Contact) profile host — always a popover.
 * Expand toggles layout inside the same popover (does not open a second popup).
 *
 * ```ts
 * await this.partnerProfile.openCollapsed(ev, { contactId: id });
 * await this.partnerProfile.openExpanded(ev, { contactId: id });
 * ```
 */
@Injectable({ providedIn: 'root' })
export class PartnerProfileService {
	constructor(private popoverCtrl: PopoverController) {}

	/** Click customer → collapsed popover; Expand stays in this popover. */
	async openCollapsed(event: Event | any, options: PartnerProfileOpenOptions): Promise<void> {
		await this.present(event, { ...options, layout: 'collapsed' });
	}

	/** Same popover chrome, already on Customer profile (tabs) layout. */
	async openExpanded(event: Event | any, options: PartnerProfileOpenOptions): Promise<void> {
		await this.present(event, { ...options, layout: 'expanded' });
	}

	private async present(event: Event | any, options: PartnerProfileOpenOptions): Promise<void> {
		const contactId = options?.contactId ?? options?.contact?.Id;
		if (!contactId && !options?.contact) return;

		const layout = options?.layout === 'expanded' ? 'expanded' : 'collapsed';
		const popover = await this.popoverCtrl.create({
			component: PartnerProfilePopoverComponent,
			event,
			componentProps: {
				contactId,
				contact: options?.contact || null,
				extraActions: options?.extraActions || [],
				layout,
			},
			cssClass: layout === 'expanded' ? 'partner-profile-popover partner-profile-popover-expanded' : 'partner-profile-popover',
			dismissOnSelect: false,
			showBackdrop: true,
		});
		await popover.present();
	}
}
