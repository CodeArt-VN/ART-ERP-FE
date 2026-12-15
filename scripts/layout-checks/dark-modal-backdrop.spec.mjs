import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const theme = path.join(__dirname, '../../src/theme');
const common = fs.readFileSync(path.join(theme, 'common.scss'), 'utf8');
const defaultTheme = fs.readFileSync(path.join(theme, '_default-theme.scss'), 'utf8');
const mixins = fs.readFileSync(path.join(theme, '_mixins.scss'), 'utf8');

function darkModalBlock(src) {
	const marker = 'Dark-only: match deal-list popover glass';
	const start = src.indexOf(marker);
	assert.ok(start > -1, 'dark modal glass comment missing in common.scss');
	const htmlDark = src.indexOf('html.dark {', start);
	assert.ok(htmlDark > -1, 'html.dark block missing');
	const close = src.indexOf('\n.nfc-scanner-modal', htmlDark);
	assert.ok(close > htmlDark, 'expected .nfc-scanner-modal after dark modal block');
	return src.slice(htmlDark, close);
}

describe('dark modal glass source contract', () => {
	const block = darkModalBlock(common);

	it('defines soft backdrop opacity token only (no custom surface/border tokens)', () => {
		assert.match(defaultTheme, /--modal-backdrop-opacity:\s*0\.16/);
		assert.doesNotMatch(defaultTheme, /--modal-surface-top/);
		assert.doesNotMatch(defaultTheme, /--modal-backdrop-color/);
		assert.doesNotMatch(defaultTheme, /--modal-box-shadow/);
	});

	it('applies mixins.glass on ::part(content) like deal-list popover', () => {
		assert.match(mixins, /@mixin glass \{[\s\S]*background:\s*var\(--glass-bg\)/);
		assert.match(mixins, /border:\s*1px\s+solid\s+var\(--glass-border\)/);
		assert.match(mixins, /box-shadow:\s*var\(--glass-shadow\)/);
		assert.match(block, /--background:\s*transparent/);
		assert.match(block, /--box-shadow:\s*none/);
		assert.match(block, /ion-modal::part\(content\)\s*\{[\s\S]*@include mixins\.glass/);
		assert.match(block, /ion-modal ion-content\s*\{[\s\S]*--background:\s*transparent/);
		assert.doesNotMatch(block, /0\.45/);
		assert.doesNotMatch(block, /--ion-toolbar-background:\s*transparent/);
		assert.doesNotMatch(block, /--ion-item-background:\s*transparent/);
	});

	it('deal-stage-timeline-popover still uses the same glass mixin', () => {
		assert.match(common, /\.deal-stage-timeline-popover[\s\S]*@include mixins\.glass/);
		assert.match(common, /html\.dark\s*\{[\s\S]*--glass-border:\s*rgba\(var\(--ion-color-primary-rgb\),\s*0\.12\)/);
		assert.match(common, /html\.dark\s*\{[\s\S]*--glass-shadow:\s*0\s+2px\s+14px\s+rgba\(0,\s*0,\s*0,\s*0\.2\)/);
		assert.match(common, /html\.dark\s*\{[\s\S]*--glass-bg:\s*rgba\(var\(--ion-color-primary-rgb\),\s*0\.04\)/);
	});

	it('leaves PR #304 header/footer saturate(100%) blur untouched', () => {
		assert.match(common, /\.header-background,\s*\n\s*\.footer-background\s*\{/);
		assert.match(common, /backdrop-filter:\s*saturate\(100%\)\s*blur\(20px\)/);
	});
});
