import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { TranslateModule } from '@ngx-translate/core';
import { of, Subject } from 'rxjs';
import { BIReport } from 'src/app/interfaces/options-interface';
import { EnvService } from 'src/app/services/core/env.service';
import { ReportService } from 'src/app/services/custom/report.service';
import { lib } from 'src/app/services/static/global-functions';

import { ReportChartComponent } from './report-chart.component';

describe('ReportChartComponent', () => {
	let component: ReportChartComponent;
	let fixture: ComponentFixture<ReportChartComponent>;
	let rpt: jasmine.SpyObj<ReportService>;
	let storedReport: BIReport | null;

	const sampleReport = (): BIReport =>
		({
			Id: 5,
			Code: 'SO',
			Name: 'SO report',
			DataConfig: {
				Schema: { Id: 1, Type: 'Dataset', Code: 'x', Name: 'x' },
				TimeFrame: {} as any,
				CompareBy: [{ Property: 'Status', Title: 'Status' }],
				MeasureBy: [{ Property: 'Count', Title: 'Count' }],
				Interval: { Property: 'Date', Type: 'Day', Title: 'Date' },
				Transform: {} as any,
			},
			ChartScript: '',
			ChartConfig: null,
		}) as any;

	beforeEach(waitForAsync(() => {
		storedReport = null;
		rpt = jasmine.createSpyObj('ReportService', ['getReport', 'readReports', 'getReportData', 'regReportTrackingData'], {
			reportConfigTracking: new Subject<any>(),
		});
		rpt.getReport.and.callFake((id: number) => (storedReport?.Id == id ? storedReport : null));
		rpt.readReports.and.callFake(() => {
			storedReport = sampleReport();
			return Promise.resolve();
		});
		rpt.regReportTrackingData.and.returnValue(new Subject<any>());

		TestBed.configureTestingModule({
			declarations: [ReportChartComponent],
			imports: [IonicStandaloneModule, ReactiveFormsModule, TranslateModule.forRoot()],
			providers: [
				{ provide: ReportService, useValue: rpt },
				{
					provide: EnvService,
					useValue: { getEvents: () => of(), showMessage: () => {} },
				},
			],
		})
			.overrideTemplate(ReportChartComponent, '')
			.compileComponents();

		fixture = TestBed.createComponent(ReportChartComponent);
		component = fixture.componentInstance;
	}));

	it('loads reports then applies config when report is not in memory yet', fakeAsync(() => {
		component.reportId = 5;
		expect(rpt.readReports).toHaveBeenCalled();
		expect(component.report).toBeFalsy();

		tick();
		expect(component.report?.Id).toBe(5);
		expect(component.measureBy).toContain('Count');

		tick(300);
		expect(rpt.getReportData).toHaveBeenCalledWith(5);
	}));

	it('does not throw when reportId is set before reports are available', () => {
		rpt.readReports.and.returnValue(Promise.resolve());
		expect(() => {
			component.reportId = 5;
		}).not.toThrow();
	});

	it('applies immediately when report already exists in memory', fakeAsync(() => {
		storedReport = sampleReport();
		component.reportId = 5;
		expect(rpt.readReports).not.toHaveBeenCalled();
		expect(component.report?.Id).toBe(5);
		tick(300);
		expect(rpt.getReportData).toHaveBeenCalledWith(5);
	}));

	it('rebinds data tracking when reportId changes and keeps viewMode', fakeAsync(() => {
		const first$ = new Subject<any>();
		const second$ = new Subject<any>();
		rpt.regReportTrackingData.and.callFake((id: number) => (id == 5 ? first$ : second$));

		storedReport = sampleReport();
		component.viewMode = 'full';
		component.reportId = 5;
		fixture.detectChanges(false);
		tick(300);

		const nextReport = sampleReport();
		nextReport.Id = 7;
		nextReport.Name = 'Other';
		rpt.getReport.and.callFake((id: number) => (id == 7 ? nextReport : storedReport));

		component.reportId = 7;
		tick(300);

		expect(component.viewMode).toBe('full');
		expect(component.report?.Id).toBe(7);
		expect(rpt.regReportTrackingData).toHaveBeenCalledWith(7);
		expect(rpt.getReportData).toHaveBeenCalledWith(7);

		second$.next({ data: [{ Count: 1 }], comparitionData: [] });
		expect(component.isLoading).toBe(false);
	}));

	it('resets viewDimension to the first measure when reportId changes', fakeAsync(() => {
		storedReport = sampleReport();
		component.reportId = 5;
		fixture.detectChanges(false);
		tick(300);
		component.viewDimension = 'Status';

		const nextReport = sampleReport();
		nextReport.Id = 7;
		nextReport.DataConfig.MeasureBy = [{ Property: 'Revenue', Title: 'Revenue' } as any];
		nextReport.DataConfig.CompareBy = [{ Property: 'Branch', Title: 'Branch' } as any];
		rpt.getReport.and.callFake((id: number) => (id == 7 ? nextReport : storedReport));

		component.reportId = 7;
		tick(300);

		expect(component.viewDimension).toBe('Revenue');
		expect(component.dimensions).toContain('Revenue');
		expect(component.dimensions).not.toContain('Status');
	}));

	it('clears stale dataset while switching reportId so undefined labels are not shown', fakeAsync(() => {
		storedReport = sampleReport();
		component.reportId = 5;
		fixture.detectChanges(false);
		tick(300);
		component.rawData = [{ Status: 'A', Count: 1 }];
		component.rptLoaded = true;
		component.dataFetchDate = new Date();

		const nextReport = sampleReport();
		nextReport.Id = 7;
		rpt.getReport.and.callFake((id: number) => (id == 7 ? nextReport : storedReport));

		component.reportId = 7;

		expect(component.isLoading).toBe(true);
		expect(component.rptLoaded).toBe(false);
		expect(component.rawData).toEqual([]);
		expect(component.dataFetchDate).toBeUndefined();

		tick(300);
		expect(rpt.getReportData).toHaveBeenCalledWith(7);
	}));

	it('dashboardChartDimension returns viewDimension for Chart widgets', () => {
		component.viewDimension = 'Count';
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count' } };
		expect(component.dashboardChartDimension).toBe('Count');
	});

	it('dashboardChartDimension falls back to Config.ChartDimension', () => {
		component.viewDimension = undefined;
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Revenue' } };
		expect(component.dashboardChartDimension).toBe('Revenue');
	});

	it('dashboardChartDimension is empty for Summary card widgets', () => {
		component.viewDimension = 'Count';
		component.gridItem = { Config: { Type: 'Summary card', ChartDimension: 'Count' } };
		expect(component.dashboardChartDimension).toBe('');
	});

	it('dashboardChartDimension is set for Card widgets', () => {
		component.viewDimension = 'Revenue';
		component.gridItem = { Config: { Type: 'Card', ChartDimension: 'Revenue' } };
		expect(component.dashboardChartDimension).toBe('Revenue');
	});

	it('normalizeWidgetConfig migrates KPI tile / Skin and keeps Accent.Color', () => {
		const cfg: any = { Type: 'KPI tile', ChartDimension: 'Revenue', Skin: 'metric-gradient', Visual: 'sparkline', ShowDelta: true, Accent: { Color: 'purple' } };
		component.normalizeWidgetConfig(cfg);
		expect(cfg.Type).toBe('Chart');
		expect(cfg.Skin).toBeUndefined();
		expect(cfg.Visual).toBeUndefined();
		expect(cfg.ShowDelta).toBeUndefined();
		expect(cfg.Accent.Color).toBe('purple');
	});

	it('normalizeWidgetConfig keeps ShowDelta / Visual for Card type', () => {
		const cfg: any = { Type: 'Card', Visual: 'sparkline', ShowDelta: true, Accent: { Color: 'success' } };
		component.normalizeWidgetConfig(cfg);
		expect(cfg.Type).toBe('Card');
		expect(cfg.Visual).toBe(true);
		expect(cfg.ShowDelta).toBe(true);
		expect(cfg.Accent.Color).toBe('success');
	});

	it('onTypeChanged to Card defaults ShowDelta and Visual', () => {
		component.measureBy = ['Count'];
		component.viewDimension = 'Count';
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count' } };
		spyOn(component.widgetConfigChange, 'emit');

		component.onTypeChanged('Card');

		expect(component._gridItem.Config.Type).toBe('Card');
		expect(component._gridItem.Config.ShowDelta).toBe(true);
		expect(component._gridItem.Config.Visual).toBe(true);
		expect(component.widgetConfigChange.emit).toHaveBeenCalled();
	});

	it('onCardOptionToggle flips ShowDelta and Visual', () => {
		component.gridItem = { Config: { Type: 'Card', ShowDelta: true, Visual: true } };
		spyOn(component.widgetConfigChange, 'emit');

		component.onCardOptionToggle('ShowDelta');
		expect(component._gridItem.Config.ShowDelta).toBe(false);

		component.onCardOptionToggle('Visual');
		expect(component._gridItem.Config.Visual).toBe(false);
		expect(component.widgetConfigChange.emit).toHaveBeenCalledTimes(2);
	});

	it('cardShowVisual follows Config.Visual on Card type', () => {
		component.gridItem = { Config: { Type: 'Card', Visual: true } };
		expect(component.cardShowVisual).toBe(true);
		component._gridItem.Config.Visual = false;
		expect(component.cardShowVisual).toBe(false);
		component._gridItem.Config.Type = 'Chart';
		expect(component.cardShowVisual).toBe(false);
	});

	it('Card centers metric when visual is off (solo even with delta)', () => {
		component.gridItem = { Config: { Type: 'Card', ShowDelta: false, Visual: false } };
		expect(component.cardShowVisual).toBe(false);

		component.gridItem = { Config: { Type: 'Card', ShowDelta: true, Visual: false } };
		expect(component.cardShowDelta).toBe(true);
		expect(component.cardShowVisual).toBe(false);
	});

	it('gridItem setter normalizes legacy KPI tile and keeps ChartDimension', () => {
		component.viewDimension = 'Revenue';
		component.gridItem = { Config: { Type: 'KPI tile', ChartDimension: 'Revenue', Skin: 'classic' } };
		expect(component._gridItem.Config.Type).toBe('Chart');
		expect(component._gridItem.Config.Skin).toBeUndefined();
		expect(component.dashboardChartDimension).toBe('Revenue');
	});

	it('dashboardChartDimensionMethod returns MeasureBy.Method for active dimension', () => {
		const report = sampleReport();
		report.DataConfig.MeasureBy = [{ Property: 'Count', Title: 'Count', Method: 'sum' } as any];
		component.report = report;
		component.viewDimension = 'Count';
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count' } };
		expect(component.dashboardChartDimensionMethod).toBe('sum');
	});

	it('onAccentColorPicked toggles Accent background token only', () => {
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count' } };
		spyOn(component.widgetConfigChange, 'emit');

		component.onAccentColorPicked({ Code: 'success', Name: 'Success' });
		expect(component._gridItem.Config.Accent.Color).toBe('success');
		expect(component.widgetAccentToken).toBe('success');
		expect(component.widgetAccentRgbVar).toContain('success');
		expect(component.widgetAccentVar).toContain('success');
		expect(component.widgetAccentContrastVar).toContain('success-contrast');
		// Chrome falls back to report/primary unless UseContrastColors is on.
		expect(component.widgetChromeIconColor).toBe(component.useContrastColors ? undefined : 'primary');
		expect(component.widgetChromeTitleColor).toBe(component.useContrastColors ? undefined : 'primary');

		component.onAccentColorPicked({ Code: 'success', Name: 'Success' });
		expect(component._gridItem.Config.Accent).toBeUndefined();
		expect(component.widgetAccentToken).toBe('');
		expect(component.widgetAccentVar).toBeNull();
		expect(component.widgetAccentContrastVar).toBeNull();
		expect(component.widgetChromeIconColor).toBe('primary');
		expect(component.widgetChromeTitleColor).toBe('primary');
	});

	it('onAccentColorPicked clears Accent when No color selected', () => {
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count', Accent: { Color: 'purple' } } };
		spyOn(component.widgetConfigChange, 'emit');

		component.onAccentColorPicked({ Code: '', Name: 'No color' });
		expect(component._gridItem.Config.Accent).toBeUndefined();
		expect(component.widgetAccentToken).toBe('');
		expect(component.widgetConfigChange.emit).toHaveBeenCalled();
	});

	it('useContrastColors defaults true for Summary/Data table, false for Chart/Card', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Summary card', Accent: { Color: 'danger' } } };
		expect(component.useContrastColors).toBe(true);

		component.gridItem = { Config: { Type: 'Data table', Accent: { Color: 'danger' } } };
		expect(component.useContrastColors).toBe(true);

		component.gridItem = { Config: { Type: 'Chart', Accent: { Color: 'danger' } } };
		expect(component.useContrastColors).toBe(false);

		component.gridItem = { Config: { Type: 'Card', Accent: { Color: 'danger' }, Visual: true } };
		expect(component.useContrastColors).toBe(false);
	});

	it('dashboardChartColors uses accent contrast when Use contrast colors is on', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', Accent: { Color: 'danger' }, UseContrastColors: true } };
		spyOn(lib as any, 'getCssVariableValue').and.callFake((name: string) => {
			if (name === '--ion-color-danger-contrast') return '#ffffff';
			return '';
		});
		spyOn(lib, 'colorWithAlpha').and.callThrough();

		const colors = component.dashboardChartColors;
		expect(colors).toBeTruthy();
		expect(colors.text).toBe('#ffffff');
		expect(colors.background).toBe('transparent');
		expect(lib.colorWithAlpha).toHaveBeenCalled();
		expect(component.dashboardChartColors).toBe(colors);
	});

	it('dashboardChartColors is null for Chart when contrast default off', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', Accent: { Color: 'danger' } } };
		expect(component.dashboardChartColors).toBeNull();
	});

	it('dashboardChartColors is null without Widget color', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart' } };
		expect(component.dashboardChartColors).toBeNull();
	});

	it('onAccentColorPicked seeds UseContrastColors by Type', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Summary card' } };
		spyOn(component.widgetConfigChange, 'emit');
		component.onAccentColorPicked({ Code: 'success' });
		expect(component._gridItem.Config.UseContrastColors).toBe(true);

		component.gridItem = { Config: { Type: 'Chart' } };
		component.onAccentColorPicked({ Code: 'warning' });
		expect(component._gridItem.Config.UseContrastColors).toBe(false);
	});

	it('onToggleUseContrastColors flips flag', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', Accent: { Color: 'danger' }, UseContrastColors: false } };
		spyOn(component.widgetConfigChange, 'emit');
		component.onToggleUseContrastColors();
		expect(component._gridItem.Config.UseContrastColors).toBe(true);
		expect(component.useContrastColors).toBe(true);
	});

	it('onAccentPatternPicked sets Accent.Pattern and bg url', () => {
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count', Accent: { Color: 'success', Pattern: 'default' } } };
		spyOn(component.widgetConfigChange, 'emit');

		component.onAccentPatternPicked('waves');
		expect(component._gridItem.Config.Accent.Pattern).toBe('waves');
		expect(component.widgetAccentPattern).toBe('waves');
		expect(component.widgetAccentBgUrl).toContain('./assets/bg-layers-waves.svg');
		expect(component.widgetPatternOptions.find((p) => p.Code === 'waves')?.Url).toBe('./assets/bg-layers-waves.svg');
		expect(component.widgetConfigChange.emit).toHaveBeenCalled();
	});

	it('onAccentPatternPicked clear removes Pattern', () => {
		component.gridItem = { Config: { Type: 'Chart', ChartDimension: 'Count', Accent: { Color: 'success', Pattern: 'waves' } } };
		spyOn(component.widgetConfigChange, 'emit');

		component.onAccentPatternPicked('');
		expect(component._gridItem.Config.Accent.Color).toBe('success');
		expect(component._gridItem.Config.Accent.Pattern).toBeUndefined();
		expect(component.widgetAccentPattern).toBe('');
		expect(component.widgetAccentBgUrl).toBe('none');
	});

	it('onTypeChanged to Chart ensures ChartDimension when missing', () => {
		component.measureBy = ['Count'];
		component.viewDimension = 'Count';
		component.gridItem = { Config: { Type: 'Summary card', SummaryCards: [] } };
		delete component._gridItem.Config.ChartDimension;
		spyOn(component, 'onViewDimensionChange').and.callThrough();

		component.onTypeChanged('Chart');

		expect(component.onViewDimensionChange).toHaveBeenCalledWith('Count');
	});

	it('showWidgetTimeFrame hides picker when global TF is on and widget is not own', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', UseOwnTimeFrame: false } };
		component.useGlobalTimeFrame = true;
		expect(component.showWidgetTimeFrame).toBe(false);
		expect(component.shouldApplyGlobalTimeFrame).toBe(true);

		component._gridItem.Config.UseOwnTimeFrame = true;
		expect(component.showWidgetTimeFrame).toBe(true);
		expect(component.shouldApplyGlobalTimeFrame).toBe(false);
	});

	it('showWidgetTimeFrame stays visible when global TF is off', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart' } };
		component.useGlobalTimeFrame = false;
		expect(component.showWidgetTimeFrame).toBe(true);
		expect(component.shouldApplyGlobalTimeFrame).toBe(false);
	});

	it('resolveEffectiveTimeFrame prefers dashboard TF when applying global', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', UseOwnTimeFrame: false } };
		component.useGlobalTimeFrame = true;
		component._dashboardTimeFrame = {
			From: { Type: 'Relative', Period: 'Month', Amount: 1, IsPastDate: true },
			To: { Type: 'Relative', Period: 'Day', Amount: 0, IsPastDate: true },
		};
		const tf = component.resolveEffectiveTimeFrame();
		expect(tf.From.Period).toBe('Month');
	});

	it('onSetUseOwnTimeFrame switches own/global and reloads when loaded', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', UseOwnTimeFrame: false } };
		component.rptLoaded = true;
		component.report = sampleReport();
		component.useGlobalTimeFrame = true;
		component._dashboardTimeFrame = {
			From: { Type: 'Relative', Period: 'Day', Amount: 7, IsPastDate: true },
			To: { Type: 'Relative', Period: 'Day', Amount: 0, IsPastDate: true },
		};
		spyOn(component.widgetConfigChange, 'emit');
		spyOn(component, 'onReloadData');

		component.onSetUseOwnTimeFrame(true);
		expect(component._gridItem.Config.UseOwnTimeFrame).toBe(true);
		expect(component.usesDashboardTimeFrame).toBe(false);

		component.onSetUseOwnTimeFrame(false);
		expect(component._gridItem.Config.UseOwnTimeFrame).toBe(false);
		expect(component.usesDashboardTimeFrame).toBe(true);
		expect(component.widgetConfigChange.emit).toHaveBeenCalledTimes(2);
		expect(component.onReloadData).toHaveBeenCalledTimes(2);
	});

	it('normalizeWidgetConfig coerces UseOwnTimeFrame to boolean', () => {
		const cfg: any = { Type: 'Chart', UseOwnTimeFrame: 1 };
		component.normalizeWidgetConfig(cfg);
		expect(cfg.UseOwnTimeFrame).toBe(false);
		cfg.UseOwnTimeFrame = true;
		component.normalizeWidgetConfig(cfg);
		expect(cfg.UseOwnTimeFrame).toBe(true);
	});

	it('applyEffectiveTimeFrameToReport writes global From/To onto report DataConfig', () => {
		component.viewMode = 'dashboard';
		component.gridItem = { Config: { Type: 'Chart', UseOwnTimeFrame: false } };
		component.useGlobalTimeFrame = true;
		component._dashboardTimeFrame = {
			From: { Type: 'Relative', Period: 'Week', Amount: 1, IsPastDate: true },
			To: { Type: 'Relative', Period: 'Day', Amount: 0, IsPastDate: true },
		};
		component.report = sampleReport();
		component.report.DataConfig.TimeFrame = {
			From: { Type: 'Relative', Period: 'Day', Amount: 0, IsPastDate: true },
			To: { Type: 'Relative', Period: 'Day', Amount: 0, IsPastDate: true },
		} as any;

		component.applyEffectiveTimeFrameToReport();

		expect(component.report.DataConfig.TimeFrame.From.Period).toBe('Week');
		expect(component.report.DataConfig.TimeFrame.From.Amount).toBe(1);
	});

	it('dataTableColumns is CompareBy then MeasureBy titles', () => {
		const report = sampleReport();
		report.DataConfig.CompareBy = [{ Property: 'Status', Title: 'Status' } as any];
		report.DataConfig.MeasureBy = [
			{ Property: 'Count', Title: 'Count' } as any,
			{ Property: 'Amt', Title: 'Revenue' } as any,
		];
		component.report = report;
		(component as any).refreshDataTableColumns();
		expect(component.dataTableColumns).toEqual(['Status', 'Count', 'Revenue']);
	});

	it('updateDataset aggregates cards by MeasureBy.Method', () => {
		const report = sampleReport();
		report.DataConfig.MeasureBy = [
			{ Property: 'Amt', Title: 'Amt', Method: 'sum' } as any,
			{ Property: 'Amt', Title: 'AmtMax', Method: 'max' } as any,
			{ Property: 'Amt', Title: 'AmtAvg', Method: 'average' } as any,
		];
		component.report = report;

		component.updateDataset({
			dataFetchDate: new Date(),
			data: [
				{ Amt: 10, AmtMax: 10, AmtAvg: 10 },
				{ Amt: 30, AmtMax: 30, AmtAvg: 30 },
			],
			comparitionData: [
				{ Amt: 5, AmtMax: 5, AmtAvg: 5 },
				{ Amt: 15, AmtMax: 15, AmtAvg: 15 },
			],
		});

		expect(report.DataConfig.MeasureBy[0].Value).toBe(40);
		expect(report.DataConfig.MeasureBy[1].Value).toBe(30);
		expect(report.DataConfig.MeasureBy[2].Value).toBe(20);
		expect(report.DataConfig.MeasureBy[1].ComparitionValue).toBe(15);
		expect(report.DataConfig.MeasureBy[2].ComparitionValue).toBe(10);
	});
});
