import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { ActionSheetController, NavController } from '@ionic/angular/lazy';
import { TranslateService } from '@ngx-translate/core';
import { CRM_ActivityProvider, CRM_ContactProvider, CRM_ContractProvider, CRM_OpportunityProvider } from 'src/app/services/static/services.service';
import {
	PartnerInfoRow,
	PartnerProfileExtraAction,
	PartnerProfileTab,
	PartnerProfileTabCode,
	buildPartnerInfoRows,
	buildVisiblePartnerTabs,
	feedAuthor,
	formatRelativeTime,
	partnerAvatarUrl,
	partnerHeadline,
	splitActivities,
} from './partner-profile.util';

@Component({
	selector: 'app-partner-profile',
	templateUrl: './partner-profile.component.html',
	styleUrls: ['./partner-profile.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class PartnerProfileComponent implements OnChanges, OnDestroy {
	@Input() contactId: number;
	@Input() contact: any;
	/** collapsed = Lead overview card; expanded = Customer Profile with tabs */
	@Input() layout: 'collapsed' | 'expanded' = 'collapsed';
	@Input() extraActions: PartnerProfileExtraAction[] = [];
	/** When false (modal host), Ionic header owns title/close. */
	@Input() showHeader = true;

	@Output() expand = new EventEmitter<{ contactId: number; contact: any }>();
	@Output() collapse = new EventEmitter<void>();
	@Output() close = new EventEmitter<void>();
	@Output() action = new EventEmitter<{ code: string; contact: any }>();

	loading = false;
	relatedLoading = false;
	item: any = null;
	avatarURL: string | null = null;
	headline = '';
	infoRows: PartnerInfoRow[] = [];
	tabs: PartnerProfileTab[] = [];
	activeTab: PartnerProfileTabCode = 'info';

	activities: any[] = [];
	notes: any[] = [];
	deals: any[] = [];
	docs: any[] = [];

	draftNote = '';
	sendingNote = false;
	feedAuthor = feedAuthor;

	private destroyed = false;
	private relatedLoaded = false;
	private loadSeq = 0;

	constructor(
		private contactProvider: CRM_ContactProvider,
		private activityProvider: CRM_ActivityProvider,
		private opportunityProvider: CRM_OpportunityProvider,
		private contractProvider: CRM_ContractProvider,
		private actionSheetCtrl: ActionSheetController,
		private navCtrl: NavController,
		private translate: TranslateService
	) {}

	ngOnChanges(changes: SimpleChanges): void {
		if (changes['contact'] || changes['contactId'] || changes['layout']) {
			this.bootstrap();
		}
	}

	ngOnDestroy(): void {
		this.destroyed = true;
	}

	async bootstrap(): Promise<void> {
		const seq = ++this.loadSeq;
		this.relatedLoaded = false;
		this.activities = [];
		this.notes = [];
		this.deals = [];
		this.docs = [];
		this.tabs = [];
		this.activeTab = 'info';

		const id = this.contactId || this.contact?.Id;
		if (this.contact) {
			this.applyContact(this.contact);
		}

		if (id) {
			this.loading = !this.item;
			try {
				const res: any = await this.contactProvider.getAnItem(id);
				if (this.destroyed || seq !== this.loadSeq) return;
				this.applyContact(res);
			} catch {
				if (this.destroyed || seq !== this.loadSeq) return;
				if (!this.item) {
					this.item = null;
					this.infoRows = [];
				}
			} finally {
				if (seq === this.loadSeq) this.loading = false;
			}
		} else if (!this.contact) {
			this.item = null;
			this.infoRows = [];
			this.avatarURL = null;
			this.headline = '';
		}

		if (this.layout === 'expanded' && this.item?.Id) {
			await this.ensureRelated(seq);
		} else if (this.item?.Id) {
			this.refreshTabs();
		}
	}

	private applyContact(contact: any): void {
		this.item = contact || null;
		this.avatarURL = partnerAvatarUrl(contact);
		this.headline = partnerHeadline(contact);
		this.infoRows = buildPartnerInfoRows(contact);
		this.refreshTabs();
	}

	private refreshTabs(): void {
		this.tabs = buildVisiblePartnerTabs({
			contactLoaded: !!this.item,
			activities: this.activities,
			notes: this.notes,
			deals: this.deals,
			docs: this.docs,
			expanded: this.layout === 'expanded',
		});
	}

	private async ensureRelated(seq: number): Promise<void> {
		if (!this.item?.Id || this.relatedLoaded) return;
		this.relatedLoading = true;
		try {
			const id = this.item.Id;
			const [actRes, dealRes, docRes]: any[] = await Promise.all([
				this.activityProvider.read({ IDContact: id, Take: 50, Skip: 0 }, true).catch(() => ({ data: [] })),
				this.opportunityProvider.read({ IDContact: id, Take: 50, Skip: 0 }, true).catch(() => ({ data: [] })),
				this.contractProvider.read({ IDContact: id, Take: 50, Skip: 0 }, true).catch(() => ({ data: [] })),
			]);
			if (this.destroyed || seq !== this.loadSeq) return;

			const rawActivities = actRes?.data || actRes || [];
			const split = splitActivities(Array.isArray(rawActivities) ? rawActivities : []);
			this.activities = split.activities;
			this.notes = split.notes;
			this.deals = dealRes?.data || dealRes || [];
			if (!Array.isArray(this.deals)) this.deals = [];
			this.docs = docRes?.data || docRes || [];
			if (!Array.isArray(this.docs)) this.docs = [];

			this.relatedLoaded = true;
			this.refreshTabs();
			if (!this.tabs.some((t) => t.code === this.activeTab)) {
				this.activeTab = this.tabs[0]?.code || 'info';
			}
		} finally {
			if (seq === this.loadSeq) this.relatedLoading = false;
		}
	}

	selectTab(code: PartnerProfileTabCode): void {
		this.activeTab = code;
	}

	relativeTime(value: any): string {
		return formatRelativeTime(value) || '';
	}

	async submitNote(): Promise<void> {
		const text = (this.draftNote || '').trim();
		if (!text || !this.item?.Id || this.sendingNote) return;
		this.sendingNote = true;
		try {
			const saved: any = await this.activityProvider.save({
				IDContact: this.item.Id,
				TaskType: 'Note',
				Name: 'Note',
				Remark: text,
				Status: 'Done',
			});
			const row = saved?.Id ? saved : { Id: Date.now(), TaskType: 'Note', Name: 'Note', Remark: text, CreatedDate: new Date(), CreatedBy: '' };
			this.notes = [row, ...this.notes];
			this.draftNote = '';
			this.refreshTabs();
			this.activeTab = 'notes';
			this.action.emit({ code: 'note-added', contact: this.item });
		} catch {
			// Keep draft; host can listen if needed
		} finally {
			this.sendingNote = false;
		}
	}

	onExpand(): void {
		this.expand.emit({ contactId: this.item?.Id || this.contactId, contact: this.item });
	}

	/** Same header control: expand ↔ collapse without swapping chrome. */
	toggleLayout(): void {
		if (this.layout === 'expanded') {
			this.collapse.emit();
		} else {
			this.onExpand();
		}
	}

	onClose(): void {
		this.close.emit();
	}

	emitAction(code: string): void {
		this.action.emit({ code, contact: this.item });
		if (code === 'open-partner' && this.item?.Id) {
			this.navCtrl.navigateForward('/business-partner/' + this.item.Id);
			this.close.emit();
		} else if (code === 'email' && this.item?.Email) {
			window.open('mailto:' + this.item.Email, '_self');
		} else if (code === 'call' && (this.item?.WorkPhone || this.item?.BillingPhone)) {
			window.open('tel:' + (this.item.WorkPhone || this.item.BillingPhone), '_self');
		} else if (code === 'schedule') {
			// Host may handle via (action); no built-in calendar yet
		}
	}

	async openMore(): Promise<void> {
		const t = (key: string) => this.translate.instant(key);
		const buttons: any[] = [
			{ text: t('Open partner'), icon: 'open-outline', handler: () => this.emitAction('open-partner') },
			{ text: t('Compose email'), icon: 'mail-outline', handler: () => this.emitAction('email') },
			{ text: t('Call'), icon: 'call-outline', handler: () => this.emitAction('call') },
		];
		for (const a of this.extraActions || []) {
			buttons.push({
				text: t(a.label),
				icon: a.icon || 'ellipse-outline',
				role: a.danger ? 'destructive' : undefined,
				handler: () => this.emitAction(a.code),
			});
		}
		buttons.push({ text: t('Cancel'), role: 'cancel' });
		const sheet = await this.actionSheetCtrl.create({
			header: t('More'),
			buttons,
		});
		await sheet.present();
	}

	openDeal(deal: any): void {
		if (!deal?.Id) return;
		this.navCtrl.navigateForward('/deal/' + deal.Id);
		this.close.emit();
	}

	openDoc(doc: any): void {
		if (!doc?.Id) return;
		this.navCtrl.navigateForward('/crm-contract/' + doc.Id);
		this.close.emit();
	}

	trackByTab(_: number, tab: PartnerProfileTab): string {
		return tab.code;
	}

	trackByRow(_: number, row: PartnerInfoRow): string {
		return row.key;
	}

	trackById(_: number, row: any): any {
		return row?.Id ?? row;
	}
}
