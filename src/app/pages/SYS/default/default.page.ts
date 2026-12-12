import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActionSheetController, NavController } from '@ionic/angular/lazy';

import { PageBase } from 'src/app/page-base';
import { EnvService } from 'src/app/services/core/env.service';
import { dogF } from 'src/environments/environment';

@Component({
	selector: 'app-default',
	templateUrl: './default.page.html',
	styleUrls: ['./default.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class DefaultPage extends PageBase {
	constructor(
		public actionSheetController: ActionSheetController,
		public env: EnvService,
		public navCtrl: NavController
	) {
		super();
		dogF && console.log('🌲 [DefaultPage] Constructor');
	}
}
