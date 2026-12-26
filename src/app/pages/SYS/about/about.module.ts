import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { AboutPage } from './about.page';

const routes: Routes = [
	{
		path: '',
		component: AboutPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, RouterModule.forChild(routes)],
	declarations: [AboutPage],
})
export class AboutPageModule {}
