import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { TenantManagementService } from '../.services/tenant-management.service';

@Component({
	selector: 'app-client-key-config',
	templateUrl: './client-key-config.page.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ClientKeyConfigPage extends PageBase {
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
			Url: [this.manage.getBaseUrl(), Validators.required],
			ClientKey: [this.manage.getClientKey(), Validators.required],
		});
	}

	async saveConfig() {
		this.submitAttempt = true;
		if (this.formGroup.invalid) {
			this.submitAttempt = false;
			return;
		}
		const url = this.formGroup.value.Url;
		const key = this.formGroup.value.ClientKey;
		this.manage.saveConfig(url, key);
		const ok = await this.manage.grantWithClientKey(key);
		this.submitAttempt = false;
		if (!ok) {
			this.env.showMessage('Client key is invalid or revoked', 'danger');
			return;
		}
		this.env.showMessage('Saving completed!', 'success');
		await this.modalController.dismiss({ ok: true });
	}
}
