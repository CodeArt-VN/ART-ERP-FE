import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { TranslateModule } from '@ngx-translate/core';
import { ContractAiReviewComponent } from './contract-ai-review.component';
import { ContractAiReviewPopoverComponent } from './contract-ai-review.popover';

@NgModule({
	imports: [CommonModule, IonicStandaloneModule, TranslateModule],
	declarations: [ContractAiReviewComponent, ContractAiReviewPopoverComponent],
	exports: [ContractAiReviewComponent, ContractAiReviewPopoverComponent],
})
export class ContractAiReviewModule {}
