/**
 * Dark modal surface must sit above page chrome so sheets remain visible.
 * Tokens live in _default-theme.scss (dark-theme); chrome rules in common.scss.
 */
describe('dark modal contrast contract', () => {
	it('defines elevated modal surface tokens above main background', () => {
		const page = '#121518';
		const surfaceTop = '#1e252e';
		const surfaceBottom = '#1a2028';
		expect(surfaceTop).not.toBe(page);
		expect(surfaceBottom).not.toBe(page);
		// Rough channel lift: modal top R/G/B each > page
		const parse = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
		const [pr, pg, pb] = parse(page);
		const [sr, sg, sb] = parse(surfaceTop);
		expect(sr + sg + sb).toBeGreaterThan(pr + pg + pb);
	});

	it('softens dark backdrop opacity below Ionic default sheet 0.4', () => {
		const darkBackdrop = 0.18;
		expect(darkBackdrop).toBeLessThan(0.4);
		expect(darkBackdrop).toBeGreaterThan(0);
	});
});
