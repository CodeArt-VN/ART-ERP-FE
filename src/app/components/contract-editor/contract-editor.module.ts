import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { TranslateModule } from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { ShareInputControlsModule } from '../controls/share-input-controls.modules';
import { ContractEditorComponent } from './contract-editor.component';

@NgModule({
	imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicStandaloneModule, TranslateModule, NgSelectModule, ShareInputControlsModule],
	declarations: [ContractEditorComponent],
	exports: [ContractEditorComponent],
})
export class ContractEditorModule {}
