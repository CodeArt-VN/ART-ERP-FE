import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { ShareModule } from 'src/app/share.module';
import { IntegrationProviderDetailPage } from './integration-provider-detail.page';

const routes: Routes = [
	{
		path: '',
		component: IntegrationProviderDetailPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [IntegrationProviderDetailPage],
})
export class IntegrationProviderDetailPageModule {}
