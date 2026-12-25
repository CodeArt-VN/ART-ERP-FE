import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { ShareModule } from 'src/app/share.module';
import { TenantHostModalPage } from './tenant-host-modal.page';

@NgModule({
	imports: [CommonModule, FormsModule, IonicModule, ReactiveFormsModule, ShareModule],
	declarations: [TenantHostModalPage],
	exports: [TenantHostModalPage],
})
export class TenantHostModalPageModule {}
