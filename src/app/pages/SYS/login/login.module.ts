import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { LoginPage } from './login.page';

const routes: Routes = [
	{
		path: '',
		component: LoginPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicStandaloneModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [LoginPage],
})
export class LoginPageModule {}
