export const DEFAULT_DATE_PATTERN = 'dd/MM/yyyy';
export const DEFAULT_TIME_PATTERN = 'HH:mm';

const DATE_PATTERNS = new Set(['dd/MM/yyyy', 'MM/dd/yyyy', 'yyyy-MM-dd', 'dd-MM-yyyy', 'yyyy/MM/dd']);
const TIME_PATTERNS = new Set(['HH:mm', 'hh:mm a']);

/** Datetime with a time part. Date-only yyyy-MM-dd is not included. */
const API_DATETIME =
	/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-]\d{2}:?\d{2})?$/;

let datePattern = DEFAULT_DATE_PATTERN;
let timePattern = DEFAULT_TIME_PATTERN;
let revision = 0;

export function displayFormatRevision(): number {
	return revision;
}

export function currentDatePattern(): string {
	return datePattern;
}

export function currentTimePattern(): string {
	return timePattern;
}

export function setDisplayFormats(date: string | null | undefined, time: string | null | undefined): void {
	const nextDate = normalizeDatePattern(date);
	const nextTime = normalizeTimePattern(time);
	if (nextDate === datePattern && nextTime === timePattern) {
		return;
	}
	datePattern = nextDate;
	timePattern = nextTime;
	revision += 1;
}

export function normalizeDatePattern(value: unknown): string {
	const text = unwrapConfig(value);
	return DATE_PATTERNS.has(text) ? text : DEFAULT_DATE_PATTERN;
}

export function normalizeTimePattern(value: unknown): string {
	const text = unwrapConfig(value);
	if (TIME_PATTERNS.has(text)) {
		return text;
	}
	if (/12|a/i.test(text)) {
		return 'hh:mm a';
	}
	return DEFAULT_TIME_PATTERN;
}

export type DisplayDateKind = 'date' | 'datetime' | 'time';

export function displayKindFromFormat(format: string | null | undefined): DisplayDateKind {
	const text = String(format || '');
	const hasDate = /[yMdD]/.test(text);
	const hasTime = /[Hhmsa]/.test(text);
	if (hasDate && hasTime) {
		return 'datetime';
	}
	if (hasTime) {
		return 'time';
	}
	return 'date';
}

export function formatDisplay(value: unknown, kind: DisplayDateKind = 'date', failReturn = ''): string {
	const date = parseDateValue(value);
	if (!date) {
		return value == null || value === '' ? failReturn : failReturn || '';
	}
	if (kind === 'time') {
		return applyPattern(date, timePattern);
	}
	if (kind === 'datetime') {
		return `${applyPattern(date, datePattern)} ${applyPattern(date, timePattern)}`.trim();
	}
	return applyPattern(date, datePattern);
}

/** Local wall datetime for API. Date-only strings stay yyyy-MM-dd. */
export function toApiDateTime(value: unknown): unknown {
	if (value == null || value === '') {
		return value;
	}
	if (typeof value === 'string') {
		const text = value.trim();
		if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
			return text;
		}
		if (!API_DATETIME.test(text)) {
			return value;
		}
	} else if (!(value instanceof Date)) {
		return value;
	}
	const date = parseDateValue(value);
	if (!date) {
		return value;
	}
	return formatApiDateTime(date);
}

export function toApiDate(value: unknown): unknown {
	if (value == null || value === '') {
		return value;
	}
	if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
		return value.trim();
	}
	const date = parseDateValue(value);
	if (!date) {
		return value;
	}
	const y = date.getFullYear();
	const m = pad(date.getMonth() + 1);
	const d = pad(date.getDate());
	return `${y}-${m}-${d}`;
}

export function normalizeApiDates(data: any): any {
	if (data == null) {
		return data;
	}
	if (data instanceof Date) {
		return formatApiDateTime(data);
	}
	if (Array.isArray(data)) {
		return data.map((item) => normalizeApiDates(item));
	}
	if (typeof data === 'string') {
		return toApiDateTime(data);
	}
	if (typeof data === 'object') {
		for (const key of Object.keys(data)) {
			data[key] = normalizeApiDates(data[key]);
		}
	}
	return data;
}

function unwrapConfig(value: unknown): string {
	if (value && typeof value === 'object' && 'Value' in (value as any)) {
		return String((value as any).Value ?? '').trim();
	}
	return String(value ?? '').trim();
}

function parseDateValue(value: unknown): Date | null {
	if (value instanceof Date) {
		return isNaN(value.getTime()) ? null : value;
	}
	if (value == null || value === '') {
		return null;
	}
	const text = String(value).trim();
	const match = text.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-]\d{2}:?\d{2})?)?$/);
	if (!match) {
		const fallback = new Date(text);
		return isNaN(fallback.getTime()) ? null : fallback;
	}
	if (match[8]) {
		const zoned = new Date(text);
		return isNaN(zoned.getTime()) ? null : zoned;
	}
	const ms = match[7] ? Number(match[7].slice(0, 3).padEnd(3, '0')) : 0;
	const date = new Date(
		Number(match[1]),
		Number(match[2]) - 1,
		Number(match[3]),
		Number(match[4] || 0),
		Number(match[5] || 0),
		Number(match[6] || 0),
		ms
	);
	return isNaN(date.getTime()) ? null : date;
}

function formatApiDateTime(date: Date): string {
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
}

function applyPattern(date: Date, pattern: string): string {
	const hours = date.getHours();
	const hour12 = hours % 12 || 12;
	const tokens: Record<string, string> = {
		yyyy: String(date.getFullYear()),
		yy: String(date.getFullYear()).slice(-2),
		MM: pad(date.getMonth() + 1),
		dd: pad(date.getDate()),
		HH: pad(hours),
		hh: pad(hour12),
		mm: pad(date.getMinutes()),
		ss: pad(date.getSeconds()),
		a: hours < 12 ? 'AM' : 'PM',
	};
	return pattern.replace(/yyyy|yy|MM|dd|HH|hh|mm|ss|a/g, (token) => tokens[token]);
}

function pad(value: number, size = 2): string {
	return String(value).padStart(size, '0');
}
