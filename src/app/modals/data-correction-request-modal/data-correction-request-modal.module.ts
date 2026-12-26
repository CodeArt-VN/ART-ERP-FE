import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { TranslateModule } from '@ngx-translate/core';

import { ShareModule } from 'src/app/share.module';
import { DataCorrectionRequestModalPage } from './data-correction-request-modal.page';
import { ShareInputControlsModule } from 'src/app/components/controls/share-input-controls.modules';
import { PipesModule } from 'src/app/pipes/pipes.module';
import { MapCompsModule } from 'src/app/components/map-comps/map-comps.module';
import { BusinessPartnerComponentsModule } from 'src/app/pages/CRM/business-partner-detail/components/business-partner-components.module';

const routes: Routes = [
  {
    path: '',
    component: DataCorrectionRequestModalPage,
  },
];

@NgModule({
  imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, PipesModule,TranslateModule,MapCompsModule,
    BusinessPartnerComponentsModule, ShareInputControlsModule ,RouterModule.forChild(routes)],
  declarations: [DataCorrectionRequestModalPage],
})
export class DataCorrectionRequestModalPageModule {}
