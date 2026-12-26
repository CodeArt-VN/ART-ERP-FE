import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SubscriptionPlanPage } from './subscription-plan.page';
import { ShareModule } from 'src/app/share.module';
import { ClientKeyConfigPageModule } from '../client-key-config/client-key-config.module';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, ClientKeyConfigPageModule, RouterModule.forChild([{ path: '', component: SubscriptionPlanPage }])],
	declarations: [SubscriptionPlanPage],
})
export class SubscriptionPlanPageModule {}
