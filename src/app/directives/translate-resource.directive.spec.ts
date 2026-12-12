import { ElementRef } from '@angular/core';
import { of } from 'rxjs';
import { TranslateResourceDirective } from './translate-resource.directive';

describe('TranslateResourceDirective', () => {
	it('should create an instance', () => {
		const el = { nativeElement: document.createElement('span') } as ElementRef;
		const env = { languageTracking: of('vi') } as any;
		const directive = new TranslateResourceDirective(el, env);
		expect(directive).toBeTruthy();
	});
});
