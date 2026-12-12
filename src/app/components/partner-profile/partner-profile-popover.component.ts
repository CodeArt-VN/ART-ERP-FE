import { Component, HostBinding, Input, ChangeDetectionStrategy } from '@angular/core';
import { PopoverController } from '@ionic/angular/lazy';
import { PartnerProfileExtraAction } from './partner-profile.util';

@Component({
	selector: 'app-partner-profile-popover',
	template: `
		<app-partner-profile
			[contactId]="contactId"
			[contact]="contact"
			[extraActions]="extraActions"
			[layout]="layout"
			(expand)="onExpand($event)"
			(collapse)="onCollapse()"
			(close)="dismiss()"
			(action)="onAction($event)"
		></app-partner-profile>
	`,
	styles: [
		`
			:host {
				display: block;
				max-width: 100%;
				overflow-x: hidden;
			}
			:host.is-expanded {
				max-height: min(80vh, 720px);
				overflow-x: hidden;
				overflow-y: auto;
			}
		`,
	],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class PartnerProfilePopoverComponent {
	@Input() contactId: number;
	@Input() contact: any;
	@Input() extraActions: PartnerProfileExtraAction[] = [];
	/** Start collapsed; Expand keeps the same popover and switches layout. */
	@Input() layout: 'collapsed' | 'expanded' = 'collapsed';

	@HostBinding('class.is-expanded')
	get hostExpanded(): boolean {
		return this.layout === 'expanded';
	}

	constructor(private popoverCtrl: PopoverController) {}

	async onExpand(payload: { contactId: number; contact: any }): Promise<void> {
		if (payload?.contactId) this.contactId = payload.contactId;
		if (payload?.contact) this.contact = payload.contact;
		this.layout = 'expanded';
		const top = await this.popoverCtrl.getTop();
		top?.classList?.add('partner-profile-popover-expanded');
	}

	async onCollapse(): Promise<void> {
		this.layout = 'collapsed';
		const top = await this.popoverCtrl.getTop();
		top?.classList?.remove('partner-profile-popover-expanded');
	}

	dismiss(): void {
		this.popoverCtrl.dismiss(null, 'close');
	}

	onAction(payload: { code: string; contact: any }): void {
		if (payload?.code === 'open-partner') {
			this.popoverCtrl.dismiss(payload, 'action');
		}
	}
}
