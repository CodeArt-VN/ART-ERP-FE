import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { TranslateModule } from '@ngx-translate/core';
import { ContractAiReviewComponent } from './contract-ai-review.component';
import { ContractAiReviewPopoverComponent } from './contract-ai-review.popover';

@NgModule({
	imports: [CommonModule, IonicModule, TranslateModule],
	declarations: [ContractAiReviewComponent, ContractAiReviewPopoverComponent],
	exports: [ContractAiReviewComponent, ContractAiReviewPopoverComponent],
})
export class ContractAiReviewModule {}
