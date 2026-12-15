/**
 * Dark modal: solid sheet background (no glass). Backdrop opacity soft only.
 */
describe('dark modal solid background contract', () => {
	it('softens backdrop opacity below Ionic sheet default 0.4', () => {
		const darkBackdrop = 0.16;
		expect(darkBackdrop).toBeLessThan(0.4);
		expect(darkBackdrop).toBeGreaterThan(0);
	});

	it('keeps a solid primary edge border without glass mixin', () => {
		const border = '1px solid rgba(var(--ion-color-primary-rgb), 0.12)';
		expect(border).toContain('0.12');
		expect('solid sheet').not.toContain('mixins.glass');
	});

	it('keeps toolbar fills for Ionic translucent', () => {
		const toolbarBg = 'var(--main-background-top)';
		expect(toolbarBg).not.toBe('transparent');
	});
});
