import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { TranslateModule } from '@ngx-translate/core';
import { PartnerProfileComponent } from './partner-profile.component';
import { PartnerProfilePopoverComponent } from './partner-profile-popover.component';
import { PartnerProfileModalPage } from './partner-profile-modal.page';
import { PipesModule } from 'src/app/pipes/pipes.module';

@NgModule({
	imports: [CommonModule, FormsModule, IonicModule, TranslateModule, PipesModule],
	declarations: [PartnerProfileComponent, PartnerProfilePopoverComponent, PartnerProfileModalPage],
	exports: [PartnerProfileComponent, PartnerProfilePopoverComponent, PartnerProfileModalPage],
})
export class PartnerProfileModule {}
