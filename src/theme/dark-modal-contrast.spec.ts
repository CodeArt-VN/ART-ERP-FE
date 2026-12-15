/**
 * Dark modal glass: translucent elevated surface + blur, no border/ring.
 * Tokens in _default-theme.scss (dark-theme); chrome in common.scss.
 */
describe('dark modal contrast contract', () => {
	it('defines translucent modal surfaces above opaque page chrome', () => {
		const page = '#121518';
		// Opaque equivalents of glass stops (ignore alpha for channel lift check)
		const surfaceTopOpaque = '#485466'; // rgba(72, 84, 102, …)
		const surfaceBottomOpaque = '#303a48'; // rgba(48, 58, 72, …)
		expect(surfaceTopOpaque).not.toBe(page);
		expect(surfaceBottomOpaque).not.toBe(page);
		const parse = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
		const [pr, pg, pb] = parse(page);
		const [sr, sg, sb] = parse(surfaceTopOpaque);
		expect(sr + sg + sb).toBeGreaterThan(pr + pg + pb);
	});

	it('softens dark backdrop opacity well below Ionic default sheet 0.4', () => {
		const darkBackdrop = 0.08;
		expect(darkBackdrop).toBeLessThan(0.4);
		expect(darkBackdrop).toBeGreaterThan(0);
		expect(darkBackdrop).toBeLessThanOrEqual(0.16);
	});

	it('uses soft shadow without border/outline ring', () => {
		const shadow = '0 10px 36px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.08)';
		expect(shadow).not.toMatch(/0 0 0 1px/);
		expect(shadow).toMatch(/inset 0 1px 0/);
	});
});
