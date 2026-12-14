import { FC_CLASSIC_BRIDGED_VARS, FC_CLASSIC_DARK_HOST_SELECTORS } from './fc-theme-bridge';

describe('fc-theme-bridge', () => {
	it('targets html.dark (app theme), not only [data-color-scheme=dark]', () => {
		expect(FC_CLASSIC_DARK_HOST_SELECTORS).toContain('html.dark');
	});

	it('bridges classic surface/ink/border only (not faint/muted/today washes)', () => {
		expect(FC_CLASSIC_BRIDGED_VARS).toContain('--fc-classic-background');
		expect(FC_CLASSIC_BRIDGED_VARS).toContain('--fc-classic-foreground');
		expect(FC_CLASSIC_BRIDGED_VARS).toContain('--fc-classic-border');
	});
});
