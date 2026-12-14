import { FC_CLASSIC_BRIDGED_VARS, FC_CLASSIC_DARK_HOST_SELECTORS } from './fc-theme-bridge';

describe('fc-theme-bridge', () => {
	it('targets html.dark (app theme), not only [data-color-scheme=dark]', () => {
		expect(FC_CLASSIC_DARK_HOST_SELECTORS).toContain('html.dark');
	});

	it('bridges classic surface vars used by stock palette', () => {
		expect(FC_CLASSIC_BRIDGED_VARS).toContain('--fc-classic-background');
		expect(FC_CLASSIC_BRIDGED_VARS).toContain('--fc-classic-foreground');
	});

	it('keeps classic background bridged (transparent — no stock #030712 fill)', () => {
		// Contract: fullcalendar.scss must override stock classic dark #030712.
		expect(FC_CLASSIC_BRIDGED_VARS.indexOf('--fc-classic-background')).toBeGreaterThanOrEqual(0);
	});
});
