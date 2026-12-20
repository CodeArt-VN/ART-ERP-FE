import { Pipe, PipeTransform } from '@angular/core';
import { displayKindFromFormat, formatDisplay, DisplayDateKind } from '../services/static/date-format.util';

@Pipe({
	name: 'erpDate',
	pure: false,
	standalone: false,
})
export class ErpDatePipe implements PipeTransform {
	transform(value: unknown, formatOrKind?: string): string {
		const kind = isKind(formatOrKind) ? formatOrKind : displayKindFromFormat(formatOrKind);
		return formatDisplay(value, kind);
	}
}

function isKind(value: string | undefined): value is DisplayDateKind {
	return value === 'date' || value === 'datetime' || value === 'time';
}
