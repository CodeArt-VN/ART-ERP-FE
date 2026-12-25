import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Location } from '@angular/common';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { SubscriptionPlanProvider, TenantManagementService } from '../.services/tenant-management.service';
import { ClientKeyConfigPage } from '../client-key-config/client-key-config.page';

@Component({
	selector: 'app-subscription-plan',
	templateUrl: 'subscription-plan.page.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class SubscriptionPlanPage extends PageBase {
	needsClientKey = false;

	constructor(
		public pageProvider: SubscriptionPlanProvider,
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
			super.preLoadData();
		}
	}

	cycleName(cycle: number) {
		return cycle == 2 ? 'Yearly' : 'Monthly';
	}

	loadedData(event?: any) {
		(this.items || []).forEach((row) => {
			row.CycleName = this.cycleName(row.BillingCycle);
			row.MaxUsersLabel = row.MaxUsers == null ? 'Unlimited' : row.MaxUsers;
			row.StatusName = row.IsActive ? 'Active' : 'Disabled';
		});
		super.loadedData(event);
	}
}
