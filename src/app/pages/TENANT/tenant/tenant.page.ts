import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Location } from '@angular/common';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { TenantProvider, TenantManagementService } from '../.services/tenant-management.service';
import { ClientKeyConfigPage } from '../client-key-config/client-key-config.page';

@Component({
	selector: 'app-tenant',
	templateUrl: 'tenant.page.html',
	styleUrls: ['tenant.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class TenantPage extends PageBase {
	statusList = [
		{ Id: 1, Name: 'Active' },
		{ Id: 2, Name: 'Suspended' },
	];
	planList: any[] = [];
	needsClientKey = false;

	constructor(
		public pageProvider: TenantProvider,
		public manage: TenantManagementService,
		public modalController: ModalController,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public location: Location
	) {
		super();
	}

	async preLoadData(event?: any): Promise<void> {
		const ready = await this.manage.ensureSession();
		if (!ready) {
			this.needsClientKey = true;
			this.pageConfig.showSpinner = false;
			await this.openClientKeyConfig();
			return;
		}
		this.needsClientKey = false;
		try {
			const plans: any = await this.manage.listPlans();
			this.planList = Array.isArray(plans) ? plans : [];
		} catch {
			this.planList = [];
		}
		super.preLoadData(event);
	}

	async openClientKeyConfig() {
		const modal = await this.modalController.create({
			component: ClientKeyConfigPage,
			cssClass: 'form-1column',
		});
		await modal.present();
		const result = await modal.onDidDismiss();
		if (result?.data?.ok) {
			this.needsClientKey = false;
			this.pageConfig.isEndOfData = false;
			this.items = [];
			await this.preLoadData();
		}
	}

	statusName(status: number) {
		return status == 2 ? 'Suspended' : 'Active';
	}

	statusColor(status: number) {
		return status == 2 ? 'warning' : 'success';
	}

	loadedData(event?: any) {
		(this.items || []).forEach((row) => {
			row.StatusName = this.statusName(row.Status);
		});
		super.loadedData(event);
	}
}
