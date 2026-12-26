import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { ShareModule } from 'src/app/share.module';
import { NotFoundPage } from './not-found.page';

const routes: Routes = [
	{
		path: '',
		component: NotFoundPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [NotFoundPage],
})
export class NotFoundPageModule {}
