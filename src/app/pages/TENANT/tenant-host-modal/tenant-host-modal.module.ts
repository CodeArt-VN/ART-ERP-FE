import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { TenantHostModalPage } from './tenant-host-modal.page';

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule],
	declarations: [TenantHostModalPage],
	exports: [TenantHostModalPage],
})
export class TenantHostModalPageModule {}
