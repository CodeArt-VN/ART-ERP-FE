import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const theme = path.join(__dirname, '../../src/theme');
const common = fs.readFileSync(path.join(theme, 'common.scss'), 'utf8');
const defaultTheme = fs.readFileSync(path.join(theme, '_default-theme.scss'), 'utf8');

/** Extract the dark-only ion-modal separation block after so3-invoice-modal. */
function darkModalBlock(src) {
	const marker = 'Dark-only: page + modal both use --main-background';
	const start = src.indexOf(marker);
	assert.ok(start > -1, 'dark modal comment missing in common.scss');
	const htmlDark = src.indexOf('html.dark {', start);
	assert.ok(htmlDark > -1, 'html.dark block missing after dark modal comment');
	const close = src.indexOf('\n.nfc-scanner-modal', htmlDark);
	assert.ok(close > htmlDark, 'expected .nfc-scanner-modal after dark modal block');
	return src.slice(htmlDark, close);
}

describe('dark modal backdrop/shadow source contract', () => {
	const block = darkModalBlock(common);

	it('defines dark backdrop tokens without elevated surface fills', () => {
		assert.match(defaultTheme, /--modal-backdrop-opacity:\s*0\.22/);
		assert.match(defaultTheme, /--modal-backdrop-color:\s*rgb\(48,\s*62,\s*82\)/);
		assert.match(defaultTheme, /--modal-box-shadow:/);
		assert.doesNotMatch(defaultTheme, /--modal-surface-top/);
		assert.doesNotMatch(defaultTheme, /--modal-border/);
	});

	it('only adjusts backdrop and box-shadow under html.dark ion-modal', () => {
		assert.match(block, /--backdrop-opacity:\s*var\(--modal-backdrop-opacity/);
		assert.match(block, /--box-shadow:\s*var\(--modal-box-shadow\)/);
		assert.match(block, /ion-modal::part\(backdrop\)/);
		assert.match(block, /background:\s*var\(--modal-backdrop-color/);
		assert.match(block, /ion-modal::part\(content\)[\s\S]*box-shadow:\s*var\(--box-shadow\)/);
		assert.doesNotMatch(block, /--background\s*:/);
		assert.doesNotMatch(block, /--ion-toolbar-background/);
		assert.doesNotMatch(block, /--ion-item-background/);
		assert.doesNotMatch(block, /border\s*:/);
		assert.doesNotMatch(block, /outline\s*:/);
		assert.doesNotMatch(block, /backdrop-filter\s*:/);
	});

	it('leaves PR #304 header/footer saturate(100%) blur untouched', () => {
		assert.match(common, /\.header-background,\s*\n\s*\.footer-background\s*\{/);
		assert.match(common, /backdrop-filter:\s*saturate\(100%\)\s*blur\(20px\)/);
	});
});
