import {
	DEFAULT_DATE_PATTERN,
	formatDisplay,
	normalizeApiDates,
	setDisplayFormats,
	toApiDate,
	toApiDateTime,
} from './date-format.util';

describe('date-format.util', () => {
	beforeEach(() => {
		setDisplayFormats(DEFAULT_DATE_PATTERN, 'HH:mm');
	});

	it('formats display from config and falls back when the pattern is unknown', () => {
		setDisplayFormats('yyyy-MM-dd', 'hh:mm a');
		expect(formatDisplay('2026-12-20T19:13:05', 'date')).toBe('2026-12-20');
		expect(formatDisplay('2026-12-20T19:13:05', 'time')).toBe('07:13 PM');
		expect(formatDisplay('2026-12-20T19:13:05', 'datetime')).toBe('2026-12-20 07:13 PM');

		setDisplayFormats('not-a-pattern', '24');
		expect(formatDisplay('2026-12-20T07:05:00', 'datetime')).toBe('20/12/2026 07:05');
	});

	it('keeps date-only values and normalizes datetime to local API form', () => {
		expect(toApiDateTime('2026-12-20')).toBe('2026-12-20');
		expect(toApiDateTime('2026-12-20T19:13')).toBe('2026-12-20T19:13:00.000');
		expect(toApiDateTime('2026-12-20T19:13:05.127')).toBe('2026-12-20T19:13:05.127');
		expect(toApiDateTime('2026-12-20 19:13:05.0000000')).toBe('2026-12-20T19:13:05.000');
		expect(toApiDate('2026-12-20T19:13:05')).toBe('2026-12-20');
	});

	it('walks payloads without turning a date-only field into a datetime', () => {
		const payload = normalizeApiDates({
			OrderDate: '2026-12-20',
			StartDate: '2026-12-20T07:19',
			Note: 'keep me',
			Lines: [{ Expected: '2026-12-18T14:19:34.127' }],
		});
		expect(payload).toEqual({
			OrderDate: '2026-12-20',
			StartDate: '2026-12-20T07:19:00.000',
			Note: 'keep me',
			Lines: [{ Expected: '2026-12-18T14:19:34.127' }],
		});
	});
});
