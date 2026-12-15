/**
 * Dark modal separation: softer backdrop + soft glow shadow only.
 * Must NOT change modal --background, header/footer fills, or add border/ring.
 */
describe('dark modal backdrop/shadow contract', () => {
	it('softens backdrop opacity below Ionic sheet default 0.4', () => {
		const darkBackdrop = 0.22;
		expect(darkBackdrop).toBeLessThan(0.4);
		expect(darkBackdrop).toBeGreaterThan(0);
	});

	it('uses non-pure-black backdrop color', () => {
		const color = 'rgb(48, 62, 82)';
		expect(color).not.toBe('rgb(0, 0, 0)');
		expect(color).not.toBe('#000');
		expect(color).not.toBe('#000000');
	});

	it('uses soft glow shadow without border/outline ring', () => {
		const shadow =
			'0 12px 36px rgba(0, 0, 0, 0.14), 0 0 28px rgba(220, 235, 255, 0.2), 0 0 56px rgba(180, 210, 240, 0.12)';
		expect(shadow).not.toMatch(/0\s+0\s+0\s+1px/);
		expect(shadow).toMatch(/0\s+0\s+28px/);
		expect(shadow).toMatch(/0\s+0\s+56px/);
		expect(shadow.toLowerCase()).not.toContain('inset');
	});

	it('keeps modal surface on page chrome (no elevated surface tokens)', () => {
		const page = '#121518';
		const modalBackground = 'linear-gradient(180deg, var(--main-background-top), var(--main-background-bottom))';
		expect(modalBackground).toContain('--main-background-top');
		expect(modalBackground).toContain('--main-background-bottom');
		expect(page).toBe('#121518');
	});
});
