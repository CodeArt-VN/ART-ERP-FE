import { ChangeDetectionStrategy, Component, Input, OnChanges, OnInit } from '@angular/core';
import { PopoverController } from '@ionic/angular/lazy';
import {
	CONTRACT_SCANNERS,
	ContractScanClause,
	ContractScanItem,
	ContractScanResult,
	ContractScanSummary,
	contractScanLevelKey,
	contractScanStatusColor,
	contractScanStatusKey,
	summarizeContractScans,
} from './contract-ai-review.util';

@Component({
	selector: 'app-contract-ai-review-popover',
	templateUrl: './contract-ai-review.popover.html',
	styleUrls: ['./contract-ai-review.popover.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ContractAiReviewPopoverComponent implements OnInit, OnChanges {
	@Input() content = '';
	@Input() clauses: ContractScanClause[] = [];

	summary: ContractScanSummary | null = null;
	scannerId = '';
	selectedId = '';

	constructor(private popoverCtrl: PopoverController) {}

	ngOnInit() {
		this.refresh();
	}

	ngOnChanges() {
		this.refresh();
	}

	private refresh() {
		this.summary = summarizeContractScans({ content: this.content, clauses: this.clauses });
		if (!this.scannerId) this.scannerId = this.summary.results[0]?.scannerId || '';
		if (!this.selectedId) this.selectedId = this.active?.items[0]?.id || '';
	}

	get active(): ContractScanResult | null {
		return this.summary?.results.find((row) => row.scannerId === this.scannerId) || null;
	}

	get selected(): ContractScanItem | null {
		return this.active?.items.find((item) => item.id === this.selectedId) || null;
	}

	dismiss(): void {
		this.popoverCtrl.dismiss(null, 'close');
	}

	selectScanner(id: string) {
		this.scannerId = id;
		this.selectedId = this.active?.items[0]?.id || '';
	}

	selectItem(item: ContractScanItem) {
		this.selectedId = item.id;
	}

	statusKey(item: ContractScanItem): string {
		if (item.status) return contractScanStatusKey(item.status);
		return contractScanLevelKey(item.level || 'low');
	}

	statusColor(item: ContractScanItem): string {
		if (item.status) return contractScanStatusColor(item.status);
		if (item.level === 'high') return 'danger';
		if (item.level === 'medium') return 'warning';
		return 'success';
	}

	scannerLabel(id: string): string {
		return CONTRACT_SCANNERS.find((scanner) => scanner.id === id)?.name || id;
	}
}
