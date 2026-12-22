import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { TranslateModule } from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { ShareInputControlsModule } from '../controls/share-input-controls.modules';
import { ContractEditorComponent } from './contract-editor.component';

@NgModule({
	imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, TranslateModule, NgSelectModule, ShareInputControlsModule],
	declarations: [ContractEditorComponent],
	exports: [ContractEditorComponent],
})
export class ContractEditorModule {}
