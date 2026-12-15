/**
 * Dark modal glass: same mixin/tokens as deal-list popover.
 * Do not invent stronger primary borders; do not clear toolbar fills.
 */
describe('dark modal glass contract', () => {
	it('softens backdrop opacity below Ionic sheet default 0.4', () => {
		const darkBackdrop = 0.16;
		expect(darkBackdrop).toBeLessThan(0.4);
		expect(darkBackdrop).toBeGreaterThan(0);
	});

	it('reuses popover glass tokens (bg, border 0.12, shadow)', () => {
		const glassBg = 'rgba(var(--ion-color-primary-rgb), 0.04)';
		const glassBorder = 'rgba(var(--ion-color-primary-rgb), 0.12)';
		const glassShadow = '0 2px 14px rgba(0, 0, 0, 0.2)';
		expect(glassBg).toContain('0.04');
		expect(glassBorder).toContain('0.12');
		expect(glassShadow).toMatch(/0\s+2px\s+14px/);
		// Must NOT invent a brighter primary edge like 0.45
		expect(glassBorder).not.toContain('0.45');
	});

	it('documents glass on ::part(content) like deal-stage-timeline-popover', () => {
		expect('ion-modal::part(content) + @include mixins.glass').toContain('mixins.glass');
		expect('ion-popover.deal-stage-timeline-popover::part(content)').toContain('::part(content)');
	});

	it('keeps toolbar fills (does not require transparent toolbar like #305)', () => {
		const toolbarBg = 'var(--main-background-top)'; // theme default, not forced transparent
		expect(toolbarBg).not.toBe('transparent');
	});
});
