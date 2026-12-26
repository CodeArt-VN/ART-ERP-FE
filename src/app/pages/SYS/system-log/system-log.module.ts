import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { ShareModule } from 'src/app/share.module';
import { SystemLogPage } from './system-log.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: SystemLogPage }])],
	declarations: [SystemLogPage],
})
export class SystemLogPageModule {}
