import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { DefaultPage } from './default.page';

const routes: Routes = [
	{
		path: '',
		component: DefaultPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, RouterModule.forChild(routes)],
	declarations: [DefaultPage],
})
export class DefaultPageModule {}
