import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dealDir = path.join(__dirname, '../../src/app/pages/CRM/deal');
const html = fs.readFileSync(path.join(dealDir, 'deal.page.html'), 'utf8');
const scss = fs.readFileSync(path.join(dealDir, 'deal.page.scss'), 'utf8');

describe('deal.page.html layout', () => {
	it('puts status chip after deal name, not after customer', () => {
		const customer = html.indexOf('class="col-name col-customer"');
		const deal = html.indexOf('class="col-name col-deal"');
		const status = html.indexOf('class="col-chip col-status-chip"');
		assert.ok(customer > -1);
		assert.ok(deal > customer);
		assert.ok(status > deal);
	});

	it('bolds the deal name and leaves the customer name unbolded', () => {
		const customerBlock = html.slice(html.indexOf('col-customer'), html.indexOf('col-deal'));
		const dealBlock = html.slice(html.indexOf('col-deal'), html.indexOf('col-status-chip'));
		assert.equal(/class="[^"]*\bbold\b/.test(customerBlock), false);
		assert.match(dealBlock, /class="[^"]*\bbold\b/);
	});

	it('shows a customer type icon driven by IsPersonal before the customer name', () => {
		const customerBlock = html.slice(html.indexOf('col-customer'), html.indexOf('col-deal'));
		assert.ok(customerBlock.includes("_CustomerIsPersonal ? 'person-outline' : 'business-outline'"));
		assert.ok(customerBlock.indexOf('customer-type-icon') < customerBlock.indexOf('{{ i._Customer }}'));
	});

	it('puts chip spacing on ion-chip, not on empty float cells', () => {
		assert.match(scss, /\.col-chip[\s\S]*?ion-chip\s*\{\s*margin:\s*0 6px 2px 0;/);
		assert.match(scss, /\.col-id,\s*\n\s*\.col-chip[\s\S]*?\{\s*[\s\S]*?margin:\s*0;/);
	});
});
