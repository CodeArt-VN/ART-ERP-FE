import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const theme = path.join(__dirname, '../../src/theme');
const modal = fs.readFileSync(path.join(theme, 'common/_modal.scss'), 'utf8');
const ionic = fs.readFileSync(path.join(theme, 'common/_ionic.scss'), 'utf8');
const mixins = fs.readFileSync(path.join(theme, '_mixins.scss'), 'utf8');
const defaultTheme = fs.readFileSync(path.join(theme, '_default-theme.scss'), 'utf8');

function darkModalBlock(src) {
	const marker = 'Dark-only: soft backdrop';
	const start = src.indexOf(marker);
	assert.ok(start > -1, 'dark modal solid-background comment missing in common/_modal.scss');
	const mixin = src.indexOf('@mixin dark-modal-styles', start);
	assert.ok(mixin > -1, 'dark-modal-styles mixin missing');
	const apply = src.indexOf('@include mixins.when-dark', mixin);
	assert.ok(apply > mixin, 'when-dark include missing after dark modal mixin');
	const close = src.indexOf('\n.nfc-scanner-modal', apply);
	assert.ok(close > apply, 'expected .nfc-scanner-modal after dark modal block');
	return src.slice(mixin, close);
}

describe('dark modal solid background source contract', () => {
	const block = darkModalBlock(modal);

	it('keeps soft backdrop opacity token from theme (no glass surface tokens)', () => {
		assert.match(defaultTheme, /--modal-backdrop-opacity:\s*0\.16/);
		assert.doesNotMatch(defaultTheme, /--modal-surface-top/);
		assert.doesNotMatch(defaultTheme, /--modal-box-shadow/);
	});

	it('does not force transparent background or mixins.glass on ion-modal', () => {
		assert.doesNotMatch(block, /@include mixins\.glass/);
		assert.doesNotMatch(block, /--background:\s*transparent/);
		assert.doesNotMatch(block, /ion-modal ion-content/);
		assert.match(block, /--backdrop-opacity:\s*var\(--modal-backdrop-opacity,\s*0\.16\)/);
		assert.match(block, /background:\s*#000/);
		assert.match(block, /ion-modal::part\(content\)\s*\{[\s\S]*border:\s*1px\s+solid\s+rgba\(var\(--ion-color-primary-rgb\),\s*0\.12\)/);
		assert.match(block, /@include mixins\.when-dark/);
		assert.match(mixins, /@mixin when-dark[\s\S]*html\.dark[\s\S]*prefers-color-scheme:\s*dark/);
	});

	it('deal-stage-timeline-popover still uses glass mixin (popovers only)', () => {
		assert.match(ionic, /\.deal-stage-timeline-popover[\s\S]*@include mixins\.glass/);
	});

	it('leaves PR #304 header/footer saturate(100%) blur untouched', () => {
		assert.match(ionic, /\.header-background,\s*\n\s*\.footer-background\s*\{/);
		assert.match(ionic, /backdrop-filter:\s*saturate\(100%\)\s*blur\(20px\)/);
	});
});
