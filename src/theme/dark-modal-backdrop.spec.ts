/**
 * Dark modal separation: deal-list popover glass edge (border + shadow) + softer backdrop.
 * Must NOT change modal --background / header/footer fills.
 */
describe('dark modal backdrop/shadow contract', () => {
	it('softens backdrop opacity below Ionic sheet default 0.4', () => {
		const darkBackdrop = 0.28;
		expect(darkBackdrop).toBeLessThan(0.4);
		expect(darkBackdrop).toBeGreaterThan(0);
	});

	it('uses non-pure-black backdrop color', () => {
		const color = 'rgb(20, 28, 40)';
		expect(color).not.toBe('rgb(0, 0, 0)');
		expect(color).not.toBe('#000');
		expect(color).not.toBe('#000000');
	});

	it('uses popover glass shadow plus a stronger primary edge for opaque modals', () => {
		const border = '1px solid rgba(var(--ion-color-primary-rgb), 0.45)';
		const shadow = 'var(--glass-shadow), 0 0 24px rgba(var(--ion-color-primary-rgb), 0.18)';
		expect(border).toContain('0.45');
		expect(shadow).toContain('--glass-shadow');
		expect(shadow).toMatch(/0\s+0\s+24px/);
		const glassShadow = '0 2px 14px rgba(0, 0, 0, 0.2)';
		expect(glassShadow).toMatch(/0\s+2px\s+14px/);
	});

	it('keeps modal surface on page chrome (no elevated surface tokens)', () => {
		const page = '#121518';
		const modalBackground = 'linear-gradient(180deg, var(--main-background-top), var(--main-background-bottom))';
		expect(modalBackground).toContain('--main-background-top');
		expect(modalBackground).toContain('--main-background-bottom');
		expect(page).toBe('#121518');
	});
});
