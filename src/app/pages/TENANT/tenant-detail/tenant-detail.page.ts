import { Component, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NavController, LoadingController, AlertController, ModalController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { TenantProvider, TenantManagementService } from '../.services/tenant-management.service';
import { TenantHostModalPage } from '../tenant-host-modal/tenant-host-modal.page';

@Component({
	selector: 'app-tenant-detail',
	templateUrl: './tenant-detail.page.html',
	styleUrls: ['./tenant-detail.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class TenantDetailPage extends PageBase {
	segmentView = 's3';
	planList: any[] = [];
	issuedKey: string | null = null;

	constructor(
		public pageProvider: TenantProvider,
		public manage: TenantManagementService,
		public env: EnvService,
		public navCtrl: NavController,
		public route: ActivatedRoute,
		public alertCtrl: AlertController,
		public modalController: ModalController,
		public formBuilder: FormBuilder,
		public cdr: ChangeDetectorRef,
		public loadingController: LoadingController
	) {
		super();
		this.pageConfig.isDetailPage = true;
		this.formGroup = formBuilder.group({
			Id: new FormControl({ value: '', disabled: true }),
			Code: ['', Validators.required],
			Name: ['', Validators.required],
			Subdomain: [''],
			TimeZone: ['SE Asia Standard Time'],
			Remark: [''],
			Status: [1],
			PlanId: [''],
			SeatCount: [1],
			CreatedBy: new FormControl({ value: '', disabled: true }),
			CreatedDate: new FormControl({ value: '', disabled: true }),
			ModifiedBy: new FormControl({ value: '', disabled: true }),
			ModifiedDate: new FormControl({ value: '', disabled: true }),
		});
	}

	async preLoadData(event?: any): Promise<void> {
		const ready = await this.manage.ensureSession();
		if (!ready) {
			this.env.showMessage('Configure the client key to load tenants', 'warning');
			this.nav('/tenant');
			return;
		}
		try {
			const plans: any = await this.manage.listPlans();
			this.planList = Array.isArray(plans) ? plans : [];
		} catch {
			this.planList = [];
		}
		super.preLoadData(event);
	}

	segmentChanged(ev: any) {
		this.segmentView = ev.detail.value;
	}

	async saveChange() {
		if (!this.item?.Id) {
			const saved: any = await this.pageProvider.save(this.formGroup.getRawValue());
			this.savedChange(saved);
			return saved;
		}
		return super.saveChange2();
	}

	loadedData(event?: any) {
		if (this.item?.Subscriptions?.length) {
			const live = this.item.Subscriptions[0];
			this.formGroup.patchValue({ PlanId: live.PlanId, SeatCount: live.SeatCount });
		}
		if (!this.item?.Id) {
			this.segmentView = 's3';
		}
		super.loadedData(event);
	}

	async suspendTenant() {
		try {
			await this.env.showPrompt('Suspend this tenant?', null, 'Suspend tenant', 'Suspend', 'Cancel');
		} catch {
			return;
		}
		this.item = await this.manage.suspendTenant(this.item.Id);
		this.env.showMessage('Saving completed!', 'success');
		this.loadedData();
	}

	async toggleModule(module: any) {
		module.IsEnabled = !module.IsEnabled;
		this.item = await this.manage.saveTenantModules(this.item.Id, this.item.Modules);
	}

	async issueKey() {
		const issued: any = await this.manage.issueClientKey(this.item.Id, 'Client key');
		this.issuedKey = issued?.ClientKey || null;
		this.item.ClientKeys = await this.manage.listClientKeys(this.item.Id);
	}

	async copyIssuedKey() {
		if (!this.issuedKey) {
			return;
		}
		await navigator.clipboard.writeText(this.issuedKey);
		this.env.showMessage('Copied', 'success');
	}

	async revokeKey(key: any) {
		this.item.ClientKeys = await this.manage.revokeClientKey(this.item.Id, key.Id);
	}

	async rotateKey(key: any) {
		const issued: any = await this.manage.rotateClientKey(this.item.Id, key.Id);
		this.issuedKey = issued?.ClientKey || null;
		this.item.ClientKeys = await this.manage.listClientKeys(this.item.Id);
	}

	async addHost() {
		await this.openHostModal({ HostName: '', Status: 0 });
	}

	async openHost(host: any) {
		await this.openHostModal({ ...host });
	}

	async setPrimaryHost(host: any) {
		try {
			this.item = await this.manage.setPrimaryTenantHost(this.item.Id, host.Id);
			this.env.showMessage('Saving completed!', 'success');
		} catch (err: any) {
			this.env.showMessage(err?.error?.Message || err?.message || 'Verify the domain before setting it as primary', 'danger');
		}
	}

	async verifyHost(host: any) {
		try {
			this.item = await this.manage.verifyTenantHost(this.item.Id, host.Id);
			this.env.showMessage('Saving completed!', 'success');
		} catch (err: any) {
			this.env.showMessage(err?.error?.Message || 'Domain verification failed', 'danger');
			await this.openHost(host);
		}
	}

	async removeHost(host: any) {
		try {
			await this.env.showPrompt('Remove this domain?', null, 'Remove', 'Remove', 'Cancel');
		} catch {
			return;
		}
		try {
			this.item = await this.manage.removeTenantHost(this.item.Id, host.Id);
			this.env.showMessage('Saving completed!', 'success');
		} catch (err: any) {
			this.env.showMessage(err?.error?.Message || err?.message || 'Keep at least one domain', 'danger');
		}
	}

	hostVerified(host: any): boolean {
		return Number(host?.Status) === 1;
	}

	private async openHostModal(item: any) {
		const modal = await this.modalController.create({
			component: TenantHostModalPage,
			componentProps: { item, tenantId: this.item.Id },
			cssClass: 'form-1column',
			breakpoints: [0, 0.25, 0.5, 0.75, 1],
			initialBreakpoint: 0.75,
			handleBehavior: 'cycle',
			expandToScroll: false,
		});
		await modal.present();
		const { role, data } = await modal.onWillDismiss();
		if (role === 'saved' && data) {
			this.item = data;
			return;
		}
		this.item = await this.manage.getTenant(this.item.Id);
	}
}
