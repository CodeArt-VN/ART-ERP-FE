import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { TabsPageRoutingModule } from './tabs.router.module';
import { TabsPage } from './tabs.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, TabsPageRoutingModule],
	declarations: [TabsPage],
})
export class TabsPageModule {}
