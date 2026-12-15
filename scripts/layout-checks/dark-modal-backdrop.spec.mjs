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

	it('defines soft backdrop tokens and reuses glass edge (no elevated surface fills)', () => {
		assert.match(defaultTheme, /--modal-backdrop-opacity:\s*0\.28/);
		assert.match(defaultTheme, /--modal-backdrop-color:\s*rgb\(20,\s*28,\s*40\)/);
		assert.doesNotMatch(defaultTheme, /--modal-surface-top/);
		assert.doesNotMatch(defaultTheme, /--modal-box-shadow:/);
	});

	it('matches deal-list popover glass shadow + stronger primary edge under html.dark ion-modal', () => {
		assert.match(block, /--backdrop-opacity:\s*var\(--modal-backdrop-opacity/);
		assert.match(block, /--box-shadow:\s*var\(--glass-shadow\)/);
		assert.match(block, /ion-modal::part\(backdrop\)/);
		assert.match(block, /background:\s*var\(--modal-backdrop-color/);
		assert.match(block, /ion-modal::part\(content\)[\s\S]*border:\s*1px\s+solid\s+rgba\(var\(--ion-color-primary-rgb\),\s*0\.45\)/);
		assert.match(block, /ion-modal::part\(content\)[\s\S]*box-shadow:\s*var\(--glass-shadow\),\s*0\s+0\s+24px/);
		assert.doesNotMatch(block, /--background\s*:/);
		assert.doesNotMatch(block, /--ion-toolbar-background/);
		assert.doesNotMatch(block, /--ion-item-background/);
		assert.doesNotMatch(block, /backdrop-filter\s*:/);
	});

	it('deal-stage-timeline-popover still uses the same glass mixin edge', () => {
		assert.match(common, /\.deal-stage-timeline-popover[\s\S]*@include mixins\.glass/);
		assert.match(common, /html\.dark\s*\{[\s\S]*--glass-border:\s*rgba\(var\(--ion-color-primary-rgb\),\s*0\.12\)/);
		assert.match(common, /html\.dark\s*\{[\s\S]*--glass-shadow:\s*0\s+2px\s+14px\s+rgba\(0,\s*0,\s*0,\s*0\.2\)/);
	});

	it('leaves PR #304 header/footer saturate(100%) blur untouched', () => {
		assert.match(common, /\.header-background,\s*\n\s*\.footer-background\s*\{/);
		assert.match(common, /backdrop-filter:\s*saturate\(100%\)\s*blur\(20px\)/);
	});
});
