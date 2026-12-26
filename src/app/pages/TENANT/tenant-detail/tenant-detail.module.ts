import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { TenantDetailPage } from './tenant-detail.page';
import { TenantHostModalPageModule } from '../tenant-host-modal/tenant-host-modal.module';

const routes: Routes = [{ path: '', component: TenantDetailPage }];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule, TenantHostModalPageModule, RouterModule.forChild(routes)],
	declarations: [TenantDetailPage],
})
export class TenantDetailPageModule {}
