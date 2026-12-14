import { fcClassicThemePlugin } from './fc-classic-theme';

describe('fcClassicThemePlugin', () => {
	it('exports FullCalendar classic theme plugin', () => {
		expect(fcClassicThemePlugin).toBeTruthy();
		expect((fcClassicThemePlugin as { name?: string }).name).toBe('theme-classic');
	});
});
