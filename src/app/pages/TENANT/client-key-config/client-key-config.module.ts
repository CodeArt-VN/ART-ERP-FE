import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { ClientKeyConfigPage } from './client-key-config.page';

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule],
	declarations: [ClientKeyConfigPage],
	exports: [ClientKeyConfigPage],
})
export class ClientKeyConfigPageModule {}
