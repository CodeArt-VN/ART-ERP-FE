import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import {
	CONTRACT_SCANNERS,
	ContractScanClause,
	ContractScanItem,
	ContractScanResult,
	ContractScanSummary,
	contractScanLevelKey,
	contractScanQualityKey,
	contractScanScoreColor,
	contractScanStatusColor,
	contractScanStatusKey,
	summarizeContractScans,
} from './contract-ai-review.util';

@Component({
	selector: 'app-contract-ai-review',
	templateUrl: './contract-ai-review.component.html',
	styleUrls: ['./contract-ai-review.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ContractAiReviewComponent implements OnChanges {
	@Input() content = '';
	@Input() clauses: ContractScanClause[] = [];

	summary: ContractScanSummary | null = null;
	open = false;
	scannerId = '';
	selectedId = '';

	ngOnChanges() {
		this.summary = summarizeContractScans({ content: this.content, clauses: this.clauses });
		if (!this.scannerId) this.scannerId = this.summary.results[0]?.scannerId || '';
	}

	get scoreColor(): string {
		return contractScanScoreColor(this.summary?.score10 || 0);
	}

	/** Half-donut arc length for radius 36. Score 10 fills the whole semicircle. */
	get gaugeDash(): string {
		const arc = Math.PI * 36;
		const filled = arc * Math.max(0, Math.min(10, this.summary?.score10 || 0)) / 10;
		return filled.toFixed(2) + ' ' + arc.toFixed(2);
	}

	get levelKey(): string {
		return contractScanQualityKey(this.summary?.score10 || 0);
	}

	get approvalReady(): number {
		return this.active?.items.filter((item) => item.status === 'pass').length || 0;
	}

	get active(): ContractScanResult | null {
		return this.summary?.results.find((row) => row.scannerId === this.scannerId) || null;
	}

	get selected(): ContractScanItem | null {
		return this.active?.items.find((item) => item.id === this.selectedId) || null;
	}

	toggle() {
		this.open = !this.open;
		if (this.open && this.active && !this.selectedId) this.selectedId = this.active.items[0]?.id || '';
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

	scoreTone(score10: number): string {
		return contractScanScoreColor(score10);
	}
}
