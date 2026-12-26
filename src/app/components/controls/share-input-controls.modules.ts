import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { NgOptionHighlightDirective } from '@ng-select/ng-option-highlight';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslateModule } from '@ngx-translate/core';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

import { BranchBreadcrumbsComponent } from '../branch-breadcrumbs/branch-breadcrumbs.component';
import { GroupControlComponent } from '../group-control/group-control.component';
import { FieldControlComponent } from './field-control.component';
import { FormControlComponent } from './form-control.component';
import { InputControlComponent } from './input-control.component';
import { IconPickerComponent } from './icon-picker/icon-picker.component';
import { PipesModule } from 'src/app/pipes/pipes.module';
import { ColorPickerComponent } from './color-picker/color-picker.component';
import { ShareDirectivesModule } from 'src/app/directives/share-directives.module';
import { InputControlTempateDirective } from './input-control-template.directive';
import { QuillEditorComponent } from './quill-editor.component';
import { ShareVirtualScrollModule } from '../virtual-scroll/share-virtual-scroll.module';

@NgModule({
	imports: [
		CommonModule,
		RouterModule,
		FormsModule,
		ReactiveFormsModule,
		IonicStandaloneModule,
		ShareVirtualScrollModule,
		NgxMaskDirective,
		NgxMaskPipe,
		TranslateModule,
		NgSelectModule,
		NgOptionHighlightDirective,
		ShareDirectivesModule,
		PipesModule,
	],
	providers: [provideNgxMask()],

	declarations: [
		GroupControlComponent,
		FieldControlComponent,
		QuillEditorComponent,
		FormControlComponent,
		InputControlComponent,
		BranchBreadcrumbsComponent,
		IconPickerComponent,
		ColorPickerComponent,
		InputControlTempateDirective,
	],
	exports: [
		GroupControlComponent,
		FieldControlComponent,
		QuillEditorComponent,
		FormControlComponent,
		InputControlComponent,
		BranchBreadcrumbsComponent,
		IconPickerComponent,
		ColorPickerComponent,
		InputControlTempateDirective,
		ShareDirectivesModule,

		NgxMaskDirective,
		NgxMaskPipe,
		PipesModule,
	],
})
export class ShareInputControlsModule {}
