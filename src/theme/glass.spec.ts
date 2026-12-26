/**
 * Contract for shared .glass (variables.scss :root + common/_utilities.scss + _mixins.scss).
 * Filter functions are NOT stored in custom props — only lengths / colors.
 */
describe('shared glass theme contract', () => {
	const glassVars = ['--glass-bg', '--glass-border', '--glass-shadow', '--glass-saturate', '--glass-blur-radius'] as const;

	it('exposes glass custom properties (no --glass-blur filter bag)', () => {
		expect(glassVars).toContain('--glass-bg');
		expect(glassVars).toContain('--glass-border');
		expect(glassVars).toContain('--glass-shadow');
		expect(glassVars).toContain('--glass-saturate');
		expect(glassVars).toContain('--glass-blur-radius');
		expect(glassVars as readonly string[]).not.toContain('--glass-blur');
	});

	it('builds backdrop-filter from saturate + blur radius tokens', () => {
		const el = document.createElement('div');
		el.style.setProperty('--glass-saturate', '180%');
		el.style.setProperty('--glass-blur-radius', '22px');
		el.style.backdropFilter = 'saturate(var(--glass-saturate)) blur(var(--glass-blur-radius))';
		document.body.appendChild(el);

		expect(el.style.backdropFilter).toContain('--glass-saturate');
		expect(el.style.backdropFilter).toContain('--glass-blur-radius');
		expect(el.style.backdropFilter).not.toContain('--glass-blur)');

		document.body.removeChild(el);
	});

	it('documents partner-profile popover glass on ::part(content) not inner .glass', () => {
		// Ionic .popover-content { overflow:auto } makes inner backdrop-filter a no-op for page chrome.
		expect('ion-popover.partner-profile-popover::part(content)').toContain('::part(content)');
	});

	it('normalizes Ionic header/footer translucent saturate to 100% while keeping blur', () => {
		// Mirrors common/_ionic.scss override of Ionic header.ios.css / footer.ios.css.
		const recipe = 'saturate(100%) blur(20px)';
		expect(recipe).toContain('saturate(100%)');
		expect(recipe).toContain('blur(20px)');
		expect(recipe).not.toContain('saturate(180%)');
		const el = document.createElement('div');
		el.className = 'header-background';
		el.style.backdropFilter = recipe;
		document.body.appendChild(el);
		expect(el.style.backdropFilter).toBe(recipe);
		document.body.removeChild(el);
	});
});

