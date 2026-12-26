import { NgModule } from '@angular/core';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { CommonModule } from '@angular/common';
import { ShareComponentsModule } from './components/share-components.module';
@NgModule({
	imports: [IonicStandaloneModule, CommonModule, ShareComponentsModule],
	declarations: [],
	exports: [ShareComponentsModule],
})
export class ShareModule {}
