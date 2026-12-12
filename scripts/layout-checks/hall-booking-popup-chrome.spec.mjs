import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pages = path.join(__dirname, '../../src/app/pages/CRM');
const files = [
	'deal-detail/modals/activity-modal.page.html',
	'deal-detail/modals/opp-contact-modal.page.html',
	'deal-detail/modals/stage-transition-modal.page.html',
	'deal-detail/modals/allocate-payment-modal.page.html',
	'deal-detail/modals/crm-contract-modal.page.html',
	'deal-detail/modals/change-pipeline-modal.page.html',
	'deal-detail/modals/crm-quotation-modal.page.html',
	'hall-booking/hall-book-modal.page.html',
	'hall-booking/hall-booking-list-modal.page.html',
	'hall-booking/hall-booking-filter-modal.page.html',
];

describe('deal and hall-booking popup header chrome', () => {
	for (const rel of files) {
		it(`${rel} fades the header background on scroll`, () => {
			const html = fs.readFileSync(path.join(pages, rel), 'utf8');
			const header = html.match(/<ion-header\b[^>]*>/);
			assert.ok(header, rel);
			assert.ok(header[0].includes('[translucent]="true"'), rel);
			assert.ok(header[0].includes('collapse="fade"'), rel);
		});
	}

	it('deal edit-info sheet fades the header the same way', () => {
		const html = fs.readFileSync(path.join(pages, 'deal-detail/deal-detail.page.html'), 'utf8');
		const modal = html.slice(html.indexOf('class="form-2columns"'));
		const header = modal.match(/<ion-header\b[^>]*>/);
		assert.ok(header);
		assert.ok(header[0].includes('[translucent]="true"'));
		assert.ok(header[0].includes('collapse="fade"'));
	});
});
