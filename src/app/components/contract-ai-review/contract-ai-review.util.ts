/** Pluggable contract scanners. Each scan type is its own module; the review frame only lists and runs them. */
export type ContractScanLevel = 'low' | 'medium' | 'high';
export type ContractScanStatus = 'pass' | 'missing' | 'watch';
export type ContractScanView = 'gauge' | 'checklist' | 'findings';

export type ContractScanClause = {
	Name?: string;
	ContentHtml?: string;
};

export type ContractScanInput = {
	content?: string | null;
	clauses?: ContractScanClause[] | null;
};

export type ContractScanItem = {
	id: string;
	title: string;
	summary: string;
	detail: string;
	level?: ContractScanLevel;
	status?: ContractScanStatus;
};

export type ContractScanResult = {
	scannerId: string;
	view: ContractScanView;
	level: ContractScanLevel;
	score: number;
	score10: number;
	headline: string;
	items: ContractScanItem[];
};

export type ContractScanSummary = {
	score10: number;
	level: ContractScanLevel;
	results: ContractScanResult[];
};

export type ContractScannerPlugin = {
	id: string;
	name: string;
	icon: string;
	scan: (input: ContractScanInput) => ContractScanResult;
};

const LEVEL_RANK: Record<ContractScanLevel, number> = { low: 1, medium: 2, high: 3 };

export function contractScanLevelKey(level: ContractScanLevel): string {
	if (level === 'high') return 'High';
	if (level === 'medium') return 'Medium';
	return 'Low';
}

export function contractScanColor(level: ContractScanLevel): string {
	if (level === 'high') return 'danger';
	if (level === 'medium') return 'warning';
	return 'success';
}

export function contractScanStatusKey(status: ContractScanStatus): string {
	if (status === 'pass') return 'Met';
	if (status === 'missing') return 'Missing';
	return 'Needs attention';
}

export function contractScanStatusColor(status: ContractScanStatus): string {
	if (status === 'pass') return 'success';
	if (status === 'missing') return 'danger';
	return 'warning';
}

function plainText(html?: string | null): string {
	return String(html || '')
		.replace(/<[^>]+>/g, ' ')
		.replace(/&nbsp;/gi, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function scanText(input: ContractScanInput): string {
	const body = plainText(input?.content);
	const clauses = (Array.isArray(input?.clauses) ? input.clauses : [])
		.map((row) => plainText((row?.Name || '') + ' ' + (row?.ContentHtml || '')))
		.filter(Boolean)
		.join(' ');
	return (body + ' ' + clauses).trim();
}

function hasAny(text: string, pattern: RegExp): boolean {
	return pattern.test(text);
}

function overallLevel(items: ContractScanItem[]): ContractScanLevel {
	return items.reduce<ContractScanLevel>((best, item) => {
		const level = item.level || (item.status === 'missing' ? 'high' : item.status === 'watch' ? 'medium' : 'low');
		return LEVEL_RANK[level] > LEVEL_RANK[best] ? level : best;
	}, 'low');
}

function scoreOf(level: ContractScanLevel, items: ContractScanItem[]): number {
	const high = items.filter((item) => (item.level || '') === 'high' || item.status === 'missing').length;
	const medium = items.filter((item) => (item.level || '') === 'medium' || item.status === 'watch').length;
	if (level === 'high') return Math.min(96, 70 + high * 8 + medium * 3);
	if (level === 'medium') return Math.min(68, 40 + medium * 8);
	return Math.max(14, 22 + items.filter((item) => item.status === 'pass').length * 6);
}

/** Higher mark means a better review. Missing or high findings cost more than a watch item. */
function qualityScore10(items: ContractScanItem[]): number {
	let points = 10;
	for (const item of items) {
		if (item.status === 'missing' || item.level === 'high') points -= 2;
		else if (item.status === 'watch' || item.level === 'medium') points -= 1;
	}
	return Math.max(1, Math.min(10, points));
}

export function contractScanScoreColor(score10: number): string {
	if (score10 >= 8) return 'success';
	if (score10 >= 6) return 'warning';
	return 'danger';
}

export function contractScanScoreLevel(score10: number): ContractScanLevel {
	if (score10 >= 8) return 'low';
	if (score10 >= 6) return 'medium';
	return 'high';
}

/** Card badge follows the overall mark: a high score reads as a good review. */
export function contractScanQualityKey(score10: number): string {
	if (score10 >= 8) return 'Good';
	if (score10 >= 6) return 'Medium';
	return 'Needs attention';
}

function finish(scannerId: string, view: ContractScanView, headline: string, items: ContractScanItem[]): ContractScanResult {
	const level = overallLevel(items);
	const score = scoreOf(level, items);
	return { scannerId, view, level, score, score10: qualityScore10(items), headline, items };
}

function riskScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	const items: ContractScanItem[] = [];
	if (!text) {
		items.push({
			id: 'empty-body',
			level: 'high',
			title: 'Contract body is empty',
			summary: 'There is no text to review yet.',
			detail: 'A contract without a body cannot be checked for payment, cancellation, or liability.',
		});
	}
	const placeholders = String(input?.content || '').match(/\[[A-Za-z][A-Za-z0-9_]*\]/g) || [];
	if (placeholders.length) {
		items.push({
			id: 'open-placeholders',
			level: 'medium',
			title: 'Customer fields are still open',
			summary: 'Open fields remain in the text.',
			detail: 'Open fields can leave customer data blank on the signed copy.',
		});
	}
	if (text && !hasAny(text, /đặt cọc|deposit|thanh toán|payment/i)) {
		items.push({
			id: 'payment-missing',
			level: 'high',
			title: 'Payment terms are missing',
			summary: 'The text does not state deposit or payment.',
			detail: 'Without a payment or deposit sentence, collection timing is unclear.',
		});
	}
	if (text && !hasAny(text, /hủy|cancel|phạt|penalty/i)) {
		items.push({
			id: 'cancel-missing',
			level: 'medium',
			title: 'Cancellation is not covered',
			summary: 'No cancellation or penalty wording was found.',
			detail: 'If the event is cancelled, the contract does not say who pays or how much is kept.',
		});
	}
	if (!items.length) {
		items.push({
			id: 'risk-clear',
			level: 'low',
			title: 'No major risk stood out',
			summary: 'Payment and cancellation wording are present.',
			detail: 'Check dates, hall, guest count, and total amount against the booking before signature.',
		});
	}
	return finish('risk', 'gauge', 'Overall risk', items);
}

function checklistItem(id: string, ok: boolean, title: string, passSummary: string, missSummary: string, detail: string): ContractScanItem {
	return {
		id,
		status: ok ? 'pass' : 'missing',
		level: ok ? 'low' : 'high',
		title,
		summary: ok ? passSummary : missSummary,
		detail,
	};
}

function dealScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	return finish('deal', 'checklist', 'Deal fit', [
		checklistItem('deal-party', hasAny(text, /khách|guest|bên|party|công ty|company/i), 'Parties are named', 'The text names the parties.', 'Party names are not clear.', 'A deal scan looks for who is buying and who is selling.'),
		checklistItem('deal-amount', hasAny(text, /tiền|amount|giá|total|đặt cọc|deposit/i), 'Commercial amount is stated', 'An amount or deposit is present.', 'No amount or deposit was found.', 'The deal should state the banquet total or the deposit due at signing.'),
		checklistItem('deal-date', hasAny(text, /ngày|date|tiệc|event/i), 'Event timing is stated', 'A date or event reference is present.', 'Event timing is missing.', 'The deal needs the event date so operations can hold the hall.'),
	]);
}

function diligenceScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	return finish('diligence', 'checklist', 'Diligence checks', [
		checklistItem('diligence-identity', hasAny(text, /khách|guest|công ty|company|bên/i), 'Counterparty can be identified', 'The counterparty is identifiable.', 'Counterparty identity is thin.', 'Diligence checks whether the signing party can be identified from the contract text.'),
		checklistItem('diligence-scope', text.length >= 80, 'Scope is described', 'The body has enough scope to review.', 'The body is too short for diligence.', 'A short body often leaves hall, guest count, and service scope unstated.'),
		checklistItem('diligence-obligation', hasAny(text, /thanh toán|payment|đặt cọc|deposit|nghĩa vụ/i), 'Obligations are stated', 'Payment or duty wording is present.', 'Obligations are not stated.', 'Diligence looks for the duties each party must perform.'),
	]);
}

function termSheetScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	return finish('term-sheet', 'checklist', 'Term sheet coverage', [
		checklistItem('term-price', hasAny(text, /giá|amount|tiền|total/i), 'Price term', 'Price or total is present.', 'Price term is missing.', 'The term sheet should state the commercial price.'),
		checklistItem('term-deposit', hasAny(text, /đặt cọc|deposit/i), 'Deposit term', 'Deposit is present.', 'Deposit term is missing.', 'The term sheet should state the deposit percent or amount.'),
		checklistItem('term-schedule', hasAny(text, /ngày|date|lịch/i), 'Schedule term', 'A date is present.', 'Schedule term is missing.', 'The term sheet should state the event or signing date.'),
	]);
}

function legalScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	const items: ContractScanItem[] = [];
	items.push({
		id: 'legal-cancel',
		level: hasAny(text, /hủy|cancel|phạt|penalty/i) ? 'low' : 'high',
		title: 'Cancellation and penalty',
		summary: hasAny(text, /hủy|cancel|phạt|penalty/i) ? 'Cancellation wording is present.' : 'Cancellation wording is missing.',
		detail: 'Legal review checks whether cancellation, penalty, and kept deposit are written down.',
	});
	items.push({
		id: 'legal-liability',
		level: hasAny(text, /trách nhiệm|liability|bồi thường/i) ? 'low' : 'medium',
		title: 'Liability wording',
		summary: hasAny(text, /trách nhiệm|liability|bồi thường/i) ? 'Liability wording is present.' : 'Liability wording was not found.',
		detail: 'A legal scan looks for who is responsible if service, hall, or guest count changes.',
	});
	items.push({
		id: 'legal-sign',
		level: hasAny(text, /ký|sign|đại diện/i) ? 'low' : 'medium',
		title: 'Signature authority',
		summary: hasAny(text, /ký|sign|đại diện/i) ? 'Signing wording is present.' : 'Signing authority is not stated.',
		detail: 'The contract should say who signs for each party.',
	});
	return finish('legal', 'findings', 'Legal findings', items);
}

function negotiationScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	const items: ContractScanItem[] = [];
	if (!hasAny(text, /đặt cọc|deposit/i)) {
		items.push({
			id: 'nego-deposit',
			status: 'watch',
			level: 'medium',
			title: 'Deposit is open to negotiate',
			summary: 'No deposit term is locked in the text.',
			detail: 'Negotiation can still set the deposit percent and the date it is due.',
		});
	}
	if (!hasAny(text, /hủy|cancel/i)) {
		items.push({
			id: 'nego-cancel',
			status: 'watch',
			level: 'medium',
			title: 'Cancellation window is open',
			summary: 'No cancellation window is written.',
			detail: 'Agree how many days before the event a cancellation is allowed and what is kept.',
		});
	}
	if (!items.length) {
		items.push({
			id: 'nego-clear',
			status: 'pass',
			level: 'low',
			title: 'Main commercial points are written',
			summary: 'Deposit and cancellation already appear in the text.',
			detail: 'Remaining negotiation is likely limited to dates, guest count, and service extras.',
		});
	}
	return finish('negotiation', 'findings', 'Negotiation points', items);
}

function approvalScan(input: ContractScanInput): ContractScanResult {
	const text = scanText(input);
	return finish('approval', 'checklist', 'Approval readiness', [
		checklistItem('approval-body', text.length > 0, 'Document body exists', 'There is text to approve.', 'There is no body to approve.', 'Approval needs a written contract or template body.'),
		checklistItem('approval-payment', hasAny(text, /thanh toán|payment|đặt cọc|deposit/i), 'Payment term ready', 'Payment wording is present.', 'Payment wording is missing.', 'Approvers usually need the payment and deposit term before sign-off.'),
		checklistItem('approval-fields', !(String(input?.content || '').match(/\[[A-Za-z][A-Za-z0-9_]*\]/g) || []).length, 'No open placeholders', 'No open placeholders remain.', 'Open placeholders remain in the text.', 'A template can keep placeholders, but a contract sent for approval should be filled.'),
	]);
}

/** Built-in scanners. Add another module here to extend the review frame. */
export const CONTRACT_SCANNERS: ContractScannerPlugin[] = [
	{ id: 'deal', name: 'Deal scan', icon: 'briefcase-outline', scan: dealScan },
	{ id: 'diligence', name: 'Diligence scan', icon: 'search-outline', scan: diligenceScan },
	{ id: 'term-sheet', name: 'Term sheet scan', icon: 'document-text-outline', scan: termSheetScan },
	{ id: 'legal', name: 'Legal scan', icon: 'shield-outline', scan: legalScan },
	{ id: 'negotiation', name: 'Negotiation scan', icon: 'chatbubbles-outline', scan: negotiationScan },
	{ id: 'approval', name: 'Approval scan', icon: 'checkmark-done-outline', scan: approvalScan },
	{ id: 'risk', name: 'Risk scan', icon: 'warning-outline', scan: riskScan },
];

export function contractScannerById(id: string): ContractScannerPlugin | undefined {
	return CONTRACT_SCANNERS.find((scanner) => scanner.id === id);
}

export function runContractScanner(id: string, input: ContractScanInput): ContractScanResult {
	const scanner = contractScannerById(id) || CONTRACT_SCANNERS[0];
	return scanner.scan(input || {});
}

/** One overall mark for the review card. Detail still keeps each scanner result. */
export function summarizeContractScans(input: ContractScanInput): ContractScanSummary {
	const results = CONTRACT_SCANNERS.map((scanner) => scanner.scan(input || {}));
	const avg = results.reduce((sum, row) => sum + row.score10, 0) / Math.max(1, results.length);
	const score10 = Math.max(1, Math.min(10, Math.round(avg)));
	return { score10, level: contractScanScoreLevel(score10), results };
}
