import { CONTRACT_SCANNERS, runContractScanner, summarizeContractScans } from './contract-ai-review.util';

describe('contract-ai-review.util', () => {
	it('registers the seven scanner plugins with id, name, and icon', () => {
		expect(CONTRACT_SCANNERS.map((scanner) => scanner.id)).toEqual(['deal', 'diligence', 'term-sheet', 'legal', 'negotiation', 'approval', 'risk']);
		expect(CONTRACT_SCANNERS.every((scanner) => scanner.name && scanner.icon && typeof scanner.scan === 'function')).toBe(true);
	});

	it('runs the risk scanner as a gauge result', () => {
		const result = runContractScanner('risk', { content: '', clauses: [] });
		expect(result.view).toBe('gauge');
		expect(result.level).toBe('high');
		expect(result.items.some((item) => item.id === 'empty-body')).toBe(true);
	});

	it('runs the deal scanner as a checklist', () => {
		const result = runContractScanner('deal', {
			content: '<p>Khách đặt tiệc ngày 12/12. Tổng tiền và đặt cọc đã ghi.</p>',
			clauses: [],
		});
		expect(result.view).toBe('checklist');
		expect(result.items.every((item) => item.status === 'pass' || item.status === 'missing')).toBe(true);
		expect(result.score10).toBeGreaterThanOrEqual(8);
	});

	it('runs legal and approval scanners through the same frame', () => {
		const input = { content: '<p>Bên thuê đặt cọc. Nếu hủy thì mất cọc. Đại diện ký hợp đồng.</p>', clauses: [] };
		expect(runContractScanner('legal', input).view).toBe('findings');
		expect(runContractScanner('approval', input).scannerId).toBe('approval');
		expect(runContractScanner('diligence', input).items.length).toBeGreaterThan(0);
		expect(runContractScanner('term-sheet', input).items.length).toBeGreaterThan(0);
		expect(runContractScanner('negotiation', input).items.length).toBeGreaterThan(0);
	});

	it('summarizes all scanners into one score out of ten', () => {
		const summary = summarizeContractScans({ content: '<p>Khách đặt tiệc. Đặt cọc 30%. Nếu hủy thì mất cọc.</p>', clauses: [] });
		expect(summary.results.length).toBe(7);
		expect(summary.score10).toBeGreaterThanOrEqual(1);
		expect(summary.score10).toBeLessThanOrEqual(10);
	});
});
