import { IonicModule } from '@ionic/angular/lazy';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantPage } from './tenant.page';
import { ShareModule } from 'src/app/share.module';
import { ClientKeyConfigPageModule } from '../client-key-config/client-key-config.module';

@NgModule({
	imports: [IonicModule, CommonModule, FormsModule, ShareModule, ClientKeyConfigPageModule, RouterModule.forChild([{ path: '', component: TenantPage }])],
	declarations: [TenantPage],
})
export class TenantPageModule {}
