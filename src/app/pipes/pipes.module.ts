import { NgModule } from '@angular/core';
import { MyPipe, filterProperties, searchProperties, isNotDeleted, SafeHtml, SafeStyle, SafeFrame, searchNoAccents } from './filter';
import { DateFriendlyPipe, NumberFriendlyPipe } from './friendly-format.pipe';
import { ErpDatePipe } from './erp-date.pipe';
@NgModule({
	declarations: [MyPipe, filterProperties, searchProperties, isNotDeleted, SafeHtml, SafeStyle, SafeFrame, searchNoAccents, DateFriendlyPipe, NumberFriendlyPipe, ErpDatePipe],
	imports: [],
	exports: [MyPipe, filterProperties, searchProperties, isNotDeleted, SafeHtml, SafeStyle, SafeFrame, searchNoAccents, DateFriendlyPipe, NumberFriendlyPipe, ErpDatePipe],
})
export class PipesModule {}
