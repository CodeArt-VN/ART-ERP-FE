import { Injectable } from '@angular/core';
import { EVENT_TYPE } from './static/event-type';
import { currentDatePattern, currentTimePattern, setDisplayFormats } from './static/date-format.util';
import { EnvService } from './core/env.service';
import { SYS_ConfigService } from './custom/system-config.service';

const DATE_KEYS = ['DateFormat', 'TimeFormat'];

@Injectable({ providedIn: 'root' })
export class UiDateFormatService {
	constructor(
		private env: EnvService,
		private sysConfig: SYS_ConfigService
	) {
		this.env.ready?.then(() => this.reload());
		this.env.getEvents().subscribe((data) => {
			if (data?.Code === EVENT_TYPE.TENANT.BRANCH_SWITCHED) {
				this.reload();
			}
		});
	}

	applySaved(code: string, value: unknown): void {
		if (code === 'DateFormat') {
			setDisplayFormats(value as string, currentTimePattern());
			return;
		}
		if (code === 'TimeFormat') {
			setDisplayFormats(currentDatePattern(), value as string);
		}
	}

	reload(): void {
		const branch = this.env.selectedBranch;
		this.sysConfig
			.getConfig(branch, DATE_KEYS, { DateFormat: 'dd/MM/yyyy', TimeFormat: 'HH:mm' }, true)
			.then((config) => {
				setDisplayFormats(config?.DateFormat, config?.TimeFormat);
			})
			.catch(() => {
				setDisplayFormats('dd/MM/yyyy', 'HH:mm');
			});
	}
}
