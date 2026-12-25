import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { TenantManagementService } from '../.services/tenant-management.service';
import { isValidTenantHostName, normalizeTenantHostName, tenantHostVerifyValue } from '../tenant-host-name';

@Component({
	selector: 'app-tenant-host-modal',
	templateUrl: './tenant-host-modal.page.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class TenantHostModalPage extends PageBase {
	@Input() item: any;
	@Input() tenantId: number;
	verifyValue = '';

	constructor(
		public env: EnvService,
		public formBuilder: FormBuilder,
		public modalController: ModalController,
		public navCtrl: NavController,
		public route: ActivatedRoute,
		public manage: TenantManagementService
	) {
		super();
		this.pageConfig.isDetailPage = true;
		this.formGroup = formBuilder.group({
			HostName: ['', Validators.required],
			IsPrimary: [false],
		});
	}

	ngOnInit() {
		if (this.item?.Id) {
			this.formGroup.patchValue({ HostName: this.item.HostName, IsPrimary: !!this.item.IsPrimary });
			this.formGroup.get('HostName')?.disable();
		}
		this.verifyValue = tenantHostVerifyValue(this.item?.VerifyToken);
		this.pageConfig.showSpinner = false;
	}

	get pending(): boolean {
		return !!this.item?.Id && Number(this.item.Status) !== 1;
	}

	async saveHost() {
		this.submitAttempt = true;
		const host = normalizeTenantHostName(this.formGroup.getRawValue().HostName);
		if (!isValidTenantHostName(host)) {
			this.env.showMessage('Invalid domain', 'warning');
			this.submitAttempt = false;
			return;
		}
		try {
			const saved: any = await this.manage.addTenantHost(this.tenantId, host, !!this.formGroup.value.IsPrimary);
			const hosts = saved?.Hosts || [];
			this.item = hosts.find((row: any) => row.HostName === host) || hosts[hosts.length - 1];
			this.verifyValue = tenantHostVerifyValue(this.item?.VerifyToken);
			this.submitAttempt = false;
			if (!this.pending) {
				this.env.showMessage('Saving completed!', 'success');
				await this.modalController.dismiss(saved, 'saved');
				return;
			}
			this.formGroup.get('HostName')?.disable();
			this.env.showMessage('Add this TXT record, then verify the domain', 'warning');
		} catch (err: any) {
			this.submitAttempt = false;
			this.env.showMessage(err?.error?.Message || err?.message || 'Invalid domain', 'danger');
		}
	}

	async verifyHost() {
		try {
			const saved: any = await this.manage.verifyTenantHost(this.tenantId, this.item.Id);
			this.env.showMessage('Saving completed!', 'success');
			await this.modalController.dismiss(saved, 'saved');
		} catch (err: any) {
			this.env.showMessage(err?.error?.Message || 'Domain verification failed', 'danger');
		}
	}

	async copyVerifyValue() {
		if (!this.verifyValue) {
			return;
		}
		await navigator.clipboard.writeText(this.verifyValue);
		this.env.showMessage('Copied', 'success');
	}
}
