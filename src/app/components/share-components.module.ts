import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollingModule } from '@angular/cdk/scrolling';

//3th party
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { TranslateModule } from '@ngx-translate/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgOptionHighlightDirective } from '@ng-select/ng-option-highlight';
//
//Custom component
import { QueryFilterComponent } from './query-filter/query-filter.component';
import { PageTitleComponent } from './page-title/page-title.component';
import { ShareDataTableModule } from './data-table/share-data-table.module';
import { ShareVirtualScrollModule } from './virtual-scroll/share-virtual-scroll.module';

//import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { ShareInputControlsModule } from './controls/share-input-controls.modules';
import { ShareVisualizationsModule } from './visualizations/share-visualizations.modules';
import { SharePrintingModule } from './printing/share-printing.module';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { HistoryLogJsonModalComponent, HistoryLogPopoverComponent } from './toolbar/history-log-popover.component';
import { HelpDetailComponent } from '../pages/SYS/help-detail/help-detail.page';
import { PipesModule } from '../pipes/pipes.module';
import { ReorderComponent } from './reorder/reorder.component';
import { JsonViewerComponent } from './json-viewer/json-viewer.component';
import { FormatQuantityComponent } from './format-quantity/format-quantity.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { PageNotificationComponent } from './page-notification/page-notification.component';
import { EntityHistoryModalComponent } from '../modals/entity-history-modal/entity-history-modal.component';
import { PartnerProfileModule } from './partner-profile/partner-profile.module';
import { ContractEditorModule } from './contract-editor/contract-editor.module';
import { ContractAiReviewModule } from './contract-ai-review/contract-ai-review.module';

@NgModule({
	imports: [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		ScrollingModule,
		IonicStandaloneModule,
		//NgxMaskDirective,  NgxMaskPipe,
		TranslateModule,
		NgSelectModule,
		NgOptionHighlightDirective,
		//
		ShareInputControlsModule,
		ShareVirtualScrollModule,
		ShareDataTableModule,
		ShareVisualizationsModule,
		SharePrintingModule,
		PartnerProfileModule,
		ContractEditorModule,
		ContractAiReviewModule,
		PipesModule,
	],
	// providers: [provideNgxMask()],

	declarations: [
		ToolbarComponent,
		HistoryLogPopoverComponent,
		HistoryLogJsonModalComponent,
		PageTitleComponent,
		QueryFilterComponent,
		HelpDetailComponent,
		ReorderComponent,
		JsonViewerComponent,
		FormatQuantityComponent,
		NotificationsComponent,
		PageNotificationComponent,
		EntityHistoryModalComponent,
	],
	exports: [
		HelpDetailComponent,
		ToolbarComponent,
		PageTitleComponent,
		QueryFilterComponent,
		ShareInputControlsModule,
		ShareVirtualScrollModule,
		ShareDataTableModule,
		ShareVisualizationsModule,
		SharePrintingModule,
		PartnerProfileModule,
		ContractEditorModule,
		ContractAiReviewModule,
		CommonModule,
		FormsModule,
		ScrollingModule,
		IonicStandaloneModule,
		ReactiveFormsModule,
		JsonViewerComponent,
		FormatQuantityComponent,
		NotificationsComponent,
		PageNotificationComponent,
		EntityHistoryModalComponent,
		//NgxMaskDirective,  NgxMaskPipe,
		TranslateModule,
		NgSelectModule,
		NgOptionHighlightDirective,
		//FileUploadModule

		PipesModule,
		ReorderComponent,
	],
})
export class ShareComponentsModule {}
