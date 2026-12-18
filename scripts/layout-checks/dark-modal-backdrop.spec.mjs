import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const theme = path.join(__dirname, '../../src/theme');
const common = fs.readFileSync(path.join(theme, 'common.scss'), 'utf8');
const defaultTheme = fs.readFileSync(path.join(theme, '_default-theme.scss'), 'utf8');

function darkModalBlock(src) {
	const marker = 'Dark-only: soft backdrop';
	const start = src.indexOf(marker);
	assert.ok(start > -1, 'dark modal solid-background comment missing in common.scss');
	const htmlDark = src.indexOf('html.dark {', start);
	assert.ok(htmlDark > -1, 'html.dark block missing');
	const close = src.indexOf('\n.nfc-scanner-modal', htmlDark);
	assert.ok(close > htmlDark, 'expected .nfc-scanner-modal after dark modal block');
	return src.slice(htmlDark, close);
}

describe('dark modal solid background source contract', () => {
	const block = darkModalBlock(common);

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
	});

	it('deal-stage-timeline-popover still uses glass mixin (popovers only)', () => {
		assert.match(common, /\.deal-stage-timeline-popover[\s\S]*@include mixins\.glass/);
	});

	it('leaves PR #304 header/footer saturate(100%) blur untouched', () => {
		assert.match(common, /\.header-background,\s*\n\s*\.footer-background\s*\{/);
		assert.match(common, /backdrop-filter:\s*saturate\(100%\)\s*blur\(20px\)/);
	});
});
