import { Component, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NavController, LoadingController, AlertController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { SubscriptionPlanProvider, TenantManagementService } from '../.services/tenant-management.service';

@Component({
	selector: 'app-subscription-plan-detail',
	templateUrl: './subscription-plan-detail.page.html',
	styleUrls: ['./subscription-plan-detail.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class SubscriptionPlanDetailPage extends PageBase {
	segmentView = 's3';
	limitRows: any[] = [];
	limitForm: FormGroup;

	constructor(
		public pageProvider: SubscriptionPlanProvider,
		public manage: TenantManagementService,
		public env: EnvService,
		public navCtrl: NavController,
		public route: ActivatedRoute,
		public alertCtrl: AlertController,
		public formBuilder: FormBuilder,
		public cdr: ChangeDetectorRef,
		public loadingController: LoadingController
	) {
		super();
		this.pageConfig.isDetailPage = true;
		this.limitForm = formBuilder.group({});
		this.formGroup = formBuilder.group({
			Id: new FormControl({ value: '', disabled: true }),
			Code: ['', Validators.required],
			Name: ['', Validators.required],
			BillingCycle: [1],
			Price: [0],
			Currency: ['VND'],
			MaxUsers: [''],
			TrialDays: [0],
			IsPublic: [true],
			IsActive: [true],
			Remark: [''],
			CreatedDate: new FormControl({ value: '', disabled: true }),
			ModifiedDate: new FormControl({ value: '', disabled: true }),
		});
	}

	async preLoadData(event?: any): Promise<void> {
		const ready = await this.manage.ensureSession();
		if (!ready) {
			this.env.showMessage('Configure the client key to load tenants', 'warning');
			this.nav('/subscription-plan');
			return;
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
		this.limitRows = (this.item?.Limits || []).map((row: any) => ({
			...row,
			LimitValue: row.LimitValue == null ? '' : row.LimitValue,
		}));
		const controls: Record<string, FormControl> = {};
		this.limitRows.forEach((row) => {
			controls[row.LimitKey] = new FormControl(row.LimitValue);
		});
		this.limitForm = this.formBuilder.group(controls);
		if (!this.item?.Id) {
			this.segmentView = 's3';
		}
		super.loadedData(event);
	}

	async toggleModule(module: any) {
		module.IsEnabled = !module.IsEnabled;
		const ids = (this.item.Modules || []).filter((m: any) => m.IsEnabled).map((m: any) => m.Id);
		this.item = await this.manage.savePlanModules(this.item.Id, ids);
		this.loadedData();
	}

	async saveLimits() {
		const payload = this.limitRows.map((row) => {
			const value = this.limitForm.get(row.LimitKey)?.value;
			return {
				LimitKey: row.LimitKey,
				LimitValue: value === '' || value == null ? null : Number(value),
			};
		});
		this.item = await this.manage.savePlanLimits(this.item.Id, payload);
		this.env.showMessage('Saving completed!', 'success');
		this.loadedData();
	}
}
