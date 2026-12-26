import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { FormArray, ReactiveFormsModule } from '@angular/forms';
import { IonicStandaloneModule, ItemReorderEventDetail } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { Subject, of } from 'rxjs';
import { BIReport } from 'src/app/interfaces/options-interface';
import { EnvService } from 'src/app/services/core/env.service';
import { DynamicScriptLoaderService } from 'src/app/services/custom/custom.service';
import { ReportService } from 'src/app/services/custom/report.service';
import { EVENT_TYPE } from 'src/app/services/static/event-type';
import { SYS_SchemaProvider } from 'src/app/services/static/services.service';

import { ReportConfigComponent } from './report-config.component';

describe('ReportConfigComponent', () => {
	let component: ReportConfigComponent;
	let fixture: ComponentFixture<ReportConfigComponent>;
	let rpt: jasmine.SpyObj<ReportService>;
	let events$: Subject<any>;

	const sampleReport = (): BIReport =>
		({
			Id: 5,
			Code: 'SO',
			Name: 'SO report',
			DataConfig: {
				Schema: { Id: 1, Type: 'Dataset', Code: 'x', Name: 'x' },
				TimeFrame: {
					Dimension: 'OrderDate',
					From: { Type: 'Relative', IsPastDate: true, Period: 'Day', Amount: 7 },
					To: { Type: 'Relative', IsPastDate: true, Period: 'Day', Amount: 0 },
				},
				CompareTo: { Type: 'Relative', IsPastDate: true, Period: 'Day', Amount: 0 },
				CompareBy: [
					{ Property: 'Status', Title: 'Status' },
					{ Property: 'Branch', Title: 'Branch' },
					{ Property: 'Channel', Title: 'Channel' },
				],
				MeasureBy: [
					{ Property: 'Amount', Title: 'Amount', Method: 'sum' },
					{ Property: 'Qty', Title: 'Qty', Method: 'sum' },
				],
				Interval: { Property: 'OrderDate', Type: 'Day', Title: 'Order date' },
				Transform: { Filter: { Dimension: 'logical', Operator: 'AND' } },
			},
			ChartScript: '',
			ChartConfig: null,
		}) as any;

	beforeEach(waitForAsync(() => {
		events$ = new Subject();
		rpt = jasmine.createSpyObj('ReportService', ['getReport', 'updateChartConfigFromScript'], {
			commonOptions: { timeConfigPeriod: [{ name: 'Day', code: 'Day' }] },
		});
		rpt.getReport.and.returnValue(sampleReport());

		TestBed.configureTestingModule({
			declarations: [ReportConfigComponent],
			imports: [IonicStandaloneModule, ReactiveFormsModule, TranslateModule.forRoot()],
			providers: [
				{ provide: ReportService, useValue: rpt },
				{ provide: EnvService, useValue: { language: { current: 'en-US' }, getEvents: () => events$.asObservable() } },
				{ provide: SYS_SchemaProvider, useValue: { search: () => of([]), getAnItem: () => Promise.resolve(null) } },
				{ provide: DynamicScriptLoaderService, useValue: { loadResources: () => Promise.resolve() } },
			],
		})
			.overrideTemplate(ReportConfigComponent, '')
			.compileComponents();

		fixture = TestBed.createComponent(ReportConfigComponent);
		component = fixture.componentInstance;
		component.reportId = 5;
		fixture.detectChanges();
	}));

	afterEach(() => {
		document.documentElement.classList.remove('dark', 'light');
	});

	it('should create and build form from report', () => {
		expect(component).toBeTruthy();
		expect(component.form).toBeTruthy();
		expect(component.form.get('Interval.Property')?.value).toBe('OrderDate');
	});

	it('clearChartInterval clears Property, Type, and Title', () => {
		component.clearChartInterval();
		expect(component.form.get('Interval')?.value).toEqual({
			Property: null,
			Type: null,
			Title: null,
		});
	});

	it('toggleSort flips CompareBy and MeasureBy sorting flags independently', () => {
		expect(component.sortingCompareBy).toBeFalse();
		expect(component.sortingMeasureBy).toBeFalse();

		component.toggleSort('CompareBy');
		expect(component.sortingCompareBy).toBeTrue();
		expect(component.sortingMeasureBy).toBeFalse();

		component.toggleSort('MeasureBy');
		expect(component.sortingCompareBy).toBeTrue();
		expect(component.sortingMeasureBy).toBeTrue();

		component.toggleSort('CompareBy');
		expect(component.sortingCompareBy).toBeFalse();
	});

	/** Mimic Ionic ItemReorderEventDetail.complete(array) splice reorder. */
	function mockReorderEvent(from: number, to: number): CustomEvent<ItemReorderEventDetail> {
		const complete = jasmine.createSpy('complete').and.callFake((items?: any[]) => {
			if (!items) return;
			const moved = items.splice(from, 1)[0];
			items.splice(to, 0, moved);
			return items;
		});
		return {
			detail: { from, to, complete } as ItemReorderEventDetail,
		} as CustomEvent<ItemReorderEventDetail>;
	}

	it('doReorder moves CompareBy FormArray items', () => {
		const compareBy = component.form.get('CompareBy') as FormArray;
		expect(compareBy.at(0).get('Property')?.value).toBe('Status');
		expect(compareBy.at(2).get('Property')?.value).toBe('Channel');

		component.doReorder(mockReorderEvent(0, 2), 'CompareBy');

		expect(compareBy.at(0).get('Property')?.value).toBe('Branch');
		expect(compareBy.at(1).get('Property')?.value).toBe('Channel');
		expect(compareBy.at(2).get('Property')?.value).toBe('Status');
	});

	it('doReorder moves MeasureBy FormArray items', () => {
		const measureBy = component.form.get('MeasureBy') as FormArray;
		expect(measureBy.at(0).get('Property')?.value).toBe('Amount');

		component.doReorder(mockReorderEvent(1, 0), 'MeasureBy');

		expect(measureBy.at(0).get('Property')?.value).toBe('Qty');
		expect(measureBy.at(1).get('Property')?.value).toBe('Amount');
	});

	it('resolveAceTheme picks chrome for light and tomorrow_night for dark', () => {
		document.documentElement.classList.remove('dark');
		document.documentElement.classList.add('light');
		expect(component.resolveAceTheme()).toBe('ace/theme/chrome');

		document.documentElement.classList.remove('light');
		document.documentElement.classList.add('dark');
		expect(component.resolveAceTheme()).toBe('ace/theme/tomorrow_night');
	});

	it('applyAceTheme sets theme on both editors', () => {
		const setTheme = jasmine.createSpy('setTheme');
		const editorStub = { setTheme, destroy: jasmine.createSpy('destroy'), container: { remove: jasmine.createSpy('remove') } };
		component.chartConfigEditor = editorStub;
		component.chartScriptEditor = { ...editorStub, setTheme };
		document.documentElement.classList.add('dark');

		component.applyAceTheme();

		expect(setTheme).toHaveBeenCalledWith('ace/theme/tomorrow_night');
		expect(setTheme).toHaveBeenCalledTimes(2);
	});

	it('reapplies Ace theme after CHANGE_THEME', fakeAsync(() => {
		spyOn(component, 'applyAceTheme');
		events$.next({ Code: EVENT_TYPE.APP.CHANGE_THEME, Value: 'Dark' });
		expect(component.applyAceTheme).not.toHaveBeenCalled();
		tick(100);
		expect(component.applyAceTheme).toHaveBeenCalled();
	}));

	it('toggleAceFullscreen requests fullscreen on the wrap', () => {
		const wrap = document.createElement('div');
		const requestFullscreen = jasmine.createSpy('requestFullscreen');
		(wrap as any).requestFullscreen = requestFullscreen;
		component.toggleAceFullscreen(wrap);
		expect(requestFullscreen).toHaveBeenCalled();
	});

	it('toggleAceFullscreen exits when wrap is already fullscreen', () => {
		const wrap = document.createElement('div');
		Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: () => wrap });
		const exitFullscreen = spyOn(document, 'exitFullscreen').and.returnValue(Promise.resolve());
		component.toggleAceFullscreen(wrap);
		expect(exitFullscreen).toHaveBeenCalled();
		Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: () => null });
	});

	it('isElementFullscreen follows aceFullscreenEl', () => {
		const wrap = document.createElement('div');
		component.aceFullscreenEl = wrap;
		expect(component.isElementFullscreen(wrap)).toBeTrue();
		expect(component.isElementFullscreen(document.createElement('div'))).toBeFalse();
	});
});
