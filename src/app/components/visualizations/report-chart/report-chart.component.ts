import { Component, EventEmitter, HostBinding, Input, OnInit, Output, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { BIReport, ReportDataConfig } from 'src/app/interfaces/options-interface';
import { EnvService } from 'src/app/services/core/env.service';
import { ReportService } from 'src/app/services/custom/report.service';
import { EVENT_TYPE } from 'src/app/services/static/event-type';
import { lib } from 'src/app/services/static/global-functions';
import { aggregateMeasureSeries } from './report-chart-aggregate.util';

@Component({
	selector: 'app-report-chart',
	templateUrl: './report-chart.component.html',
	styleUrls: ['./report-chart.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ReportChartComponent implements OnInit {
	subscriptions: Subscription[] = []; //Subscriptions
	rptLoaded = false; //Set true when first data come
	isLoading = true; //Show loading when data is loading
	dataFetchDate: Date; //To show last time load data
	dataIntervalProperty: string; //To pass to chart component
	dataIntervalType: string; //To pass to chart component
	compareBy: string[] = []; //Compare by to pass to chart component
	measureBy: string[] = []; //Measure by to show card row and pass to chart component
	rawData: any[] = []; //Raw data from services
	comparitionData: any[] = []; //Comparition data

	report: BIReport = null; //Report config

	chartType: string = 'auto'; //Chart type
	chartScript: string; //Chart script
	chartOption: any = null; //Chart option

	/** Set data directly to the component without going through the data subscription */
	@Input() set data(ds) {
		if (ds) {
			this.updateDataset(ds);
		}
	}

	/** Report Id to find report config */
	_reportId: number;
	private trackingStarted = false;
	private dataTrackingSub: Subscription;

	@Input() set reportId(v: number) {
		if (!v) return;

		const idChanged = !this._reportId || this._reportId != v;
		this._reportId = v;

		if (idChanged && this.trackingStarted) {
			this.bindReportTracking(this._reportId);
		}

		const report = this.rpt.getReport(this._reportId);
		if (report?.DataConfig) {
			this.applyReportConfig(report, idChanged);
			return;
		}

		// Outside BI pages, report list may not be loaded yet — load then apply.
		this.isLoading = true;
		this.rpt
			.readReports()
			.then(() => {
				if (this._reportId != v) return;
				const loaded = this.rpt.getReport(this._reportId);
				if (loaded?.DataConfig) {
					this.applyReportConfig(loaded, true);
				} else {
					this.isLoading = false;
					console.log('Report with Id=' + this._reportId + ' not found!');
				}
			})
			.catch(() => {
				this.isLoading = false;
			});
	}

	/** Apply report config once BIReport (+ DataConfig) is available in memory. */
	private applyReportConfig(report: BIReport, loadData: boolean) {
		this.report = report;
		const cfg = this.report.DataConfig;
		if (!cfg) {
			this.isLoading = false;
			return;
		}

		cfg.CompareBy = cfg.CompareBy || [];
		cfg.MeasureBy = cfg.MeasureBy || [];
		cfg.Schema = cfg.Schema || ({} as any);

		this.buildForm(cfg);
		this.compareBy = cfg.CompareBy.map((x) => x.Title || x.Property);
		this.measureBy = cfg.MeasureBy.map((x) => x.Title || x.Property);
		this.dataIntervalProperty = cfg.Interval?.Title || cfg.Interval?.Property;
		this.dataIntervalType = cfg.Interval?.Type;

		// New report: always activate first measure. Keeping the previous viewDimension
		// makes updateDimensions() push a stale measure and the chart stays blank.
		if (loadData) {
			this.viewDimension = this.report.viewDimension || this.measureBy[0];
		}

		if (this.report.Dimensions?.length > 0) this.dimensions = this.report.Dimensions;
		else this.updateDimensions();

		if (!this.viewDimension || !this.dimensions.includes(this.viewDimension)) {
			this.viewDimension = this.report.viewDimension || this.measureBy[0];
			if (!this.report.Dimensions?.length) this.updateDimensions();
		}

		this.chartScript = this.report.ChartScript;
		// Reset so cycling reportId does not keep the previous chart option/type.
		this.chartType = 'auto';
		this.chartOption = this.report.ChartConfig || null;
		if (cfg.Schema.Type == 'None' || this.report?.ChartConfig?.series) {
			this.chartType = 'fixed';
		}
		this.refreshDataTableColumns();
		this.reportTimeFrameSnapshot = cfg.TimeFrame ? JSON.parse(JSON.stringify(cfg.TimeFrame)) : null;

		if (!cfg.Schema.Id) {
			this.rptLoaded = true;
			this.isLoading = false;
		}

		if (loadData) {
			// Clear previous chart state so we don't flash stale series / "undefined" labels while loading.
			this.isLoading = true;
			this.rptLoaded = false;
			this.rawData = [];
			this.comparitionData = [];
			this.dataFetchDate = undefined;
			setTimeout(() => {
				this.applyEffectiveTimeFrameToReport();
				if (this.viewDimension) this.changeViewDimension.emit(this.viewDimension);
				this.rpt.getReportData(this._reportId);
			}, 300);
		}
	}

	/** (Re)bind dataset tracking when reportId changes without remounting the host. */
	private bindReportTracking(reportId: number) {
		if (this.dataTrackingSub) {
			this.dataTrackingSub.unsubscribe();
			const idx = this.subscriptions.indexOf(this.dataTrackingSub);
			if (idx >= 0) this.subscriptions.splice(idx, 1);
			this.dataTrackingSub = null;
		}
		if (!reportId) return;

		this.dataTrackingSub = this.rpt.regReportTrackingData(reportId).subscribe((ds) => {
			this.updateDataset(ds);
			this.rptLoaded = true;
			this.isLoading = false;
		});
		this.subscriptions.push(this.dataTrackingSub);
	}

	/** grid item in dashboard - to set UI responsive */
	_gridItem: any;
	@Input() set gridItem(v) {
		this._gridItem = v;
		if (!this._gridItem) {
			return;
		}
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}
		this.normalizeWidgetConfig(this._gridItem.Config);
		if (this._gridItem.Config.ChartDimension && this._gridItem.Config.ChartDimension != this.viewDimension) {
			this.onViewDimensionChange(this._gridItem.Config.ChartDimension);
		} else {
			this._gridItem.Config.ChartDimension = this.viewDimension;
		}
	}

	/**
	 * Migrate legacy widget configs (KPI tile / Skin) → current Type model.
	 * Card keeps ShowDelta / Visual; other types drop those flags.
	 */
	normalizeWidgetConfig(cfg: any) {
		if (!cfg) {
			return cfg;
		}
		if (cfg.Type === 'KPI tile') {
			cfg.Type = 'Chart';
		}
		delete cfg.Skin;
		if (cfg.Type === 'Card') {
			cfg.ShowDelta = cfg.ShowDelta === true;
			cfg.Visual = cfg.Visual === true || cfg.Visual === 'sparkline' || cfg.Visual === 'bars';
		} else {
			delete cfg.Visual;
			delete cfg.ShowDelta;
		}
		if (cfg.Accent && typeof cfg.Accent === 'object' && !cfg.Accent.Color) {
			delete cfg.Accent;
		}
		cfg.UseOwnTimeFrame = cfg.UseOwnTimeFrame === true;
		return cfg;
	}

	/** switch between Dimensions */
	@Input() viewDimension: string;

	/** View chart in dashboard or report view */
	@HostBinding('class') @Input() viewMode: 'full' | 'mini' | 'dashboard' = 'dashboard';

	/** Dashboard-wide TimeFrame is active (from BI_Dashboard.Config). */
	_useGlobalTimeFrame = false;
	@Input() set useGlobalTimeFrame(v: boolean) {
		const next = !!v;
		const changed = this._useGlobalTimeFrame !== next;
		this._useGlobalTimeFrame = next;
		if (changed && this.rptLoaded && this.report?.DataConfig) {
			this.applyEffectiveTimeFrameToReport();
			this.onReloadData();
		}
	}
	get useGlobalTimeFrame(): boolean {
		return this._useGlobalTimeFrame;
	}

	/** Shared dashboard TimeFrame value — only applied when !UseOwnTimeFrame. */
	_dashboardTimeFrame: any = null;
	@Input() set dashboardTimeFrame(v: any) {
		const prev = this._dashboardTimeFrame;
		this._dashboardTimeFrame = v;
		if (!this.rptLoaded || !this.report?.DataConfig) {
			return;
		}
		if (JSON.stringify(prev) === JSON.stringify(v)) {
			return;
		}
		if (this.shouldApplyGlobalTimeFrame) {
			this.applyEffectiveTimeFrameToReport();
			this.onReloadData();
		}
	}
	get dashboardTimeFrame(): any {
		return this._dashboardTimeFrame;
	}

	/** Snapshot of report TimeFrame at load — restore when leaving global/own overrides. */
	private reportTimeFrameSnapshot: any = null;

	/** Hide widget picker when dashboard global TF is on and this widget does not opt out. */
	get showWidgetTimeFrame(): boolean {
		if (this.viewMode !== 'dashboard') {
			return true;
		}
		if (!this._useGlobalTimeFrame) {
			return true;
		}
		return !!this._gridItem?.Config?.UseOwnTimeFrame;
	}

	get shouldApplyGlobalTimeFrame(): boolean {
		return this.viewMode === 'dashboard' && this._useGlobalTimeFrame && !this._gridItem?.Config?.UseOwnTimeFrame;
	}

	/** Dashboard global TF is on and this widget is not opted out. */
	get usesDashboardTimeFrame(): boolean {
		return this.shouldApplyGlobalTimeFrame;
	}

	/** Patch report.DataConfig.TimeFrame from global or widget form before query. */
	applyEffectiveTimeFrameToReport() {
		if (!this.report?.DataConfig) {
			return;
		}
		const tf = this.resolveEffectiveTimeFrame();
		if (!tf) {
			return;
		}
		if (!this.report.DataConfig.TimeFrame) {
			this.report.DataConfig.TimeFrame = {} as any;
		}
		if (tf.From) {
			this.report.DataConfig.TimeFrame.From = { ...tf.From };
		}
		if (tf.To) {
			this.report.DataConfig.TimeFrame.To = { ...tf.To };
		}
	}

	resolveEffectiveTimeFrame(): any {
		if (this.shouldApplyGlobalTimeFrame && this._dashboardTimeFrame) {
			return this._dashboardTimeFrame;
		}
		if (this.form) {
			return this.form.getRawValue().TimeFrame;
		}
		return this.reportTimeFrameSnapshot || this.report?.DataConfig?.TimeFrame;
	}

	/**	More toolbar */
	@ViewChild('toolPopover') toolPopover;

	constructor(
		private env: EnvService,
		public rpt: ReportService,
		public formBuilder: FormBuilder
	) {}

	ngOnInit() {
		this.trackingStarted = true;
		this.bindReportTracking(this._reportId);

		this.subscriptions.push(
			this.rpt.reportConfigTracking.subscribe((reportId) => {
				if (reportId == this._reportId || !this._reportId) {
					this.reportId = reportId;
				}
			})
		);

		this.subscriptions.push(
			this.env.getEvents().subscribe((data) => {
				if (data.Code == EVENT_TYPE.TENANT.BRANCH_SWITCHED) {
					this.onReloadData();
				}
			})
		);
	}

	ngAfterViewInit() {}

	ngOnDestroy() {
		//Unsubscribe all
		this.subscriptions.forEach((subscription) => subscription.unsubscribe());
	}

	dimensions: string[] = [];
	updateDimensions() {
		const compareBy = this.report?.DataConfig?.CompareBy || [];
		const measureBy = this.report?.DataConfig?.MeasureBy || [];
		if (compareBy.length > 0) {
			this.dimensions = compareBy.map((x) => x.Title || x.Property);
			if (this.viewDimension) {
				this.dimensions.push(this.viewDimension);
			} else if (measureBy.length) {
				this.dimensions.push(measureBy[0].Title || measureBy[0].Property);
			}
		}
	}

	/**
	 * Set dataset data
	 * @param ds Data form services
	 */
	updateDataset(ds) {
		if (!ds) return;
		let elements = document.querySelectorAll('.updatedtime-label' + this.report.Id);
		elements.forEach((element) => {
			//element.scrollIntoView({ behavior: "smooth", block: "center" });
			element.classList.add('blink');
			setTimeout(() => {
				element.classList.remove('blink');
			}, 2000);
		});
		this.dataFetchDate = ds.dataFetchDate;
		this.rawData = ds.data;
		this.comparitionData = ds.comparitionData || [];

		this.report?.DataConfig.MeasureBy.forEach((m) => {
			const key = m.Title || m.Property;
			m.Value = aggregateMeasureSeries(
				this.rawData.map((x) => x[key]),
				m.Method
			);
			m.ComparitionValue = aggregateMeasureSeries(
				this.comparitionData.map((x) => x[key]),
				m.Method
			);
			if (!m.ComparitionValue) m.ComparitionValue = 0;
		});
	}

	/**	Control tool popover */
	isToolPopoverOpen = false;
	showSummaryCardsPopover = false;

	widgetTypeOptions: Array<'Chart' | 'Summary card' | 'Data table' | 'Card'> = ['Chart', 'Summary card', 'Data table', 'Card'];

	get expressionType(): string {
		return this._gridItem?.Config?.Type ?? 'Chart';
	}

	/** Measure shown after report name on dashboard Chart / Card widgets. */
	get dashboardChartDimension(): string {
		if (this.expressionType !== 'Chart' && this.expressionType !== 'Card') {
			return '';
		}
		return this.viewDimension || this._gridItem?.Config?.ChartDimension || this.cardMetricKey || '';
	}

	/** Active measure key for Card / Chart dimension. */
	get cardMetricKey(): string {
		return this._gridItem?.Config?.ChartDimension || this.viewDimension || this.measureBy?.[0] || '';
	}

	get cardMeasure(): any {
		const key = this.cardMetricKey;
		if (!key || !this.report?.DataConfig?.MeasureBy?.length) {
			return null;
		}
		return this.report.DataConfig.MeasureBy.find((x) => (x.Title || x.Property) === key) || null;
	}

	get cardShowDelta(): boolean {
		return this.expressionType === 'Card' && !!this._gridItem?.Config?.ShowDelta;
	}

	get cardShowVisual(): boolean {
		return this.expressionType === 'Card' && !!this._gridItem?.Config?.Visual;
	}

	get cardDeltaPercent(): number {
		const m = this.cardMeasure;
		if (!m || !m.ComparitionValue) {
			return 0;
		}
		return ((m.Value - m.ComparitionValue) / m.ComparitionValue) * 100;
	}

	/** MeasureBy.Method for the active Chart dimension chip (sum / max / average…). */
	get dashboardChartDimensionMethod(): string {
		const dim = this.dashboardChartDimension;
		if (!dim || !this.report?.DataConfig?.MeasureBy?.length) {
			return '';
		}
		const m = this.report.DataConfig.MeasureBy.find((x) => (x.Title || x.Property) === dim);
		return m?.Method || '';
	}

	/** QR wallet layer patterns (same assets as user-card). First = clear. Stable *ngFor ref. */
	widgetPatternOptions: { Code: string; Name: string; Url: string }[] = [
		{ Code: '', Name: 'No pattern', Url: '' },
		{ Code: 'default', Name: 'Default', Url: './assets/bg-layers.svg' },
		{ Code: 'profile', Name: 'Profile', Url: './assets/bg-layers-profile.svg' },
		{ Code: 'member-card', Name: 'Member card', Url: './assets/bg-layers-member-card.svg' },
		{ Code: 'voucher', Name: 'Voucher', Url: './assets/bg-layers-voucher.svg' },
		{ Code: 'insurance', Name: 'Insurance', Url: './assets/bg-layers-insurance.svg' },
		{ Code: 'waves', Name: 'Waves', Url: './assets/bg-layers-waves.svg' },
	];

	/** Accent Ionic color token for dashboard widget background only (empty = default glass). */
	get widgetAccentToken(): string {
		return this._gridItem?.Config?.Accent?.Color || '';
	}

	/** Empty string = cleared (no vân). */
	get widgetAccentPattern(): string {
		const p = this._gridItem?.Config?.Accent?.Pattern;
		return p == null ? '' : String(p);
	}

	/** Stable CSS var strings — never return a new object (ngStyle object hung the dashboard). */
	get widgetAccentVar(): string | null {
		const token = this.widgetAccentToken;
		return token ? `var(--ion-color-${token})` : null;
	}

	get widgetAccentRgbVar(): string | null {
		const token = this.widgetAccentToken;
		return token ? `var(--ion-color-${token}-rgb)` : null;
	}

	/** Ionic contrast token for readable icon/title on widget color. */
	get widgetAccentContrastVar(): string | null {
		const token = this.widgetAccentToken;
		return token ? `var(--ion-color-${token}-contrast)` : null;
	}

	/** CSS url(...) for selected layer; 'none' when cleared; null when no widget color. */
	get widgetAccentBgUrl(): string | null {
		if (!this.widgetAccentToken) {
			return null;
		}
		const code = this.widgetAccentPattern;
		if (!code) {
			return 'none';
		}
		const opt = this.widgetPatternOptions.find((p) => p.Code === code);
		return opt?.Url ? `url(${opt.Url})` : 'none';
	}

	/**
	 * Types without a chart tile default contrast ON when Widget color is set.
	 * Chart / Card default OFF so ChartScript keeps theme colors unless user opts in.
	 */
	private defaultUseContrastColorsForType(type?: string): boolean {
		const t = type || this.expressionType;
		return t === 'Summary card' || t === 'Data table';
	}

	/**
	 * Widget Accent + Use contrast colors (resolved).
	 * null/undefined flag → default by Type (Summary/Data table true; Chart/Card false).
	 */
	get useContrastColors(): boolean {
		if (!this.widgetAccentToken || this.viewMode !== 'dashboard') {
			return false;
		}
		const flag = this._gridItem?.Config?.UseContrastColors;
		if (flag === true) return true;
		if (flag === false) return false;
		return this.defaultUseContrastColorsForType();
	}

	/**
	 * Shared dashboard chrome colors for every Type.
	 * With contrast ON → leave undefined so CSS uses --widget-accent-contrast.
	 * Otherwise → report icon color / primary title.
	 */
	get widgetChromeIconColor(): string | undefined {
		return this.useContrastColors ? undefined : this.report?.Color || 'primary';
	}

	get widgetChromeTitleColor(): string | undefined {
		return this.useContrastColors ? undefined : 'primary';
	}

	get widgetChromeMoreColor(): string | undefined {
		return this.useContrastColors ? undefined : 'dark';
	}

	/** Stable ref for [chartColors] — avoid new {} each CD (would re-trigger e-chart ngOnChanges). */
	private _dashboardChartColorsCache: {
		key: string;
		value: { text: string; axis: string; split: string; background: string } | null;
	} = { key: '', value: null };

	/**
	 * Dashboard chart chrome when Widget color + Use contrast colors.
	 * Null = keep global theme tokens from lib.chart*Color().
	 */
	get dashboardChartColors(): { text: string; axis: string; split: string; background: string } | null {
		const token = this.useContrastColors ? this.widgetAccentToken : '';
		const contrast = token ? lib.getCssVariableValue(`--ion-color-${token}-contrast`) : '';
		const key = `${token}|${contrast}|${this.useContrastColors ? 1 : 0}`;
		if (this._dashboardChartColorsCache.key === key) {
			return this._dashboardChartColorsCache.value;
		}
		const value =
			token && contrast
				? {
						text: contrast,
						axis: lib.colorWithAlpha(contrast, 0.82) || contrast,
						split: lib.colorWithAlpha(contrast, 0.28) || contrast,
						background: 'transparent',
					}
				: null;
		this._dashboardChartColorsCache = { key, value };
		return value;
	}

	/** Cached columns for dashboard Data table (avoid new[] every CD). */
	dataTableColumns: string[] = [];

	private refreshDataTableColumns() {
		const cfg = this.report?.DataConfig;
		if (!cfg) {
			this.dataTableColumns = [];
			return;
		}
		const compare = (cfg.CompareBy || []).map((x) => x.Title || x.Property).filter(Boolean);
		const measure = (cfg.MeasureBy || []).map((x) => x.Title || x.Property).filter(Boolean);
		const next = [...compare, ...measure];
		if (next.length === this.dataTableColumns.length && next.every((c, i) => c === this.dataTableColumns[i])) {
			return;
		}
		this.dataTableColumns = next;
	}

	presentToolPopover(e: Event) {
		this.toolPopover.event = e;
		this.isToolPopoverOpen = true;
	}

	/**	Delete chart form dashboard event */
	@Output() delete = new EventEmitter();
	onDeleteClick(ev) {
		this.delete.emit(ev);
	}

	/**
	 * Change view dimension
	 * @param v Dimension
	 */
	onViewDimensionChange(v) {
		this.viewDimension = v;
		if (this._gridItem && this._gridItem?.Config?.ChartDimension != v) {
			this._gridItem.Config.ChartDimension = v;
			this.widgetConfigChange.emit(this._gridItem);
		}
		this.updateDimensions();
		setTimeout(() => {
			this.changeViewDimension.emit(v);
		}, 0);
	}
	@Output() changeViewDimension = new EventEmitter();

	/**
	 * Toggle mini and full chart in report view
	 */
	toggleMiniChart() {
		if (this.viewMode == 'mini') {
			this.viewMode = 'full';
		} else {
			this.viewMode = 'mini';
		}
		// Let host size settle then e-chart ResizeObserver / update can redraw.
		setTimeout(() => {
			window.dispatchEvent(new Event('resize'));
		}, 160);
	}

	/** Open report handle in dashboard */
	@Output() openReport = new EventEmitter();
	onOpenReport() {
		this.isToolPopoverOpen = false;
		setTimeout(() => {
			this.openReport.emit(this.report);
		}, 0);
	}

	/** Reload data */
	onReloadData() {
		this.isLoading = true;
		this.rpt.getReportData(this._reportId, true);
	}

	compareObjects(o1: any, o2: any): boolean {
		return JSON.stringify(o1) == JSON.stringify(o2);
	}

	@Output() chartClick = new EventEmitter();
	onChartClick(e) {
		this.chartClick.emit(e);
	}

	@Output() dataChange = new EventEmitter();
	onDataChange(e) {
		this.dataChange.emit(e);
	}

	@ViewChild('popover') popover;

	form: FormGroup;

	buildForm(c: ReportDataConfig) {
		this.form = this.formBuilder.group({
			TimeFrame: this.formBuilder.group({
				From: this.formBuilder.group({
					Type: [c.TimeFrame?.From?.Type],
					IsPastDate: [c.TimeFrame?.From?.IsPastDate],
					Period: [c.TimeFrame?.From?.Period],
					Amount: [c.TimeFrame?.From?.Amount],
					Value: [c.TimeFrame?.From?.Value],
				}),
				To: this.formBuilder.group({
					Type: [c.TimeFrame?.To?.Type],
					IsPastDate: [c.TimeFrame?.To?.IsPastDate],
					Period: [c.TimeFrame?.To?.Period],
					Amount: [c.TimeFrame?.To?.Amount],
					Value: [c.TimeFrame?.To?.Value],
				}),
			}),
		});
	}
	@Output() timeRangeChange = new EventEmitter();
	onChangeTimeRange(e) {
		let timeFrame = this.form.getRawValue().TimeFrame;
		this.report.DataConfig.TimeFrame.From = timeFrame.From;
		this.report.DataConfig.TimeFrame.To = timeFrame.To;
		this.onReloadData();
		// this.rpt.runTestReport(this.report.DataConfig).subscribe(
		//   (resp: any) => {
		//     if (resp) {
		//       this.updateDataset({
		//         dataFetchDate: resp.LastModifiedDate,
		//         data: resp.Data,
		//         comparitionData: resp.ComparitionData,
		//       });
		//     }
		//   },
		//   (error) => {
		//     console.log(error);
		//   },
		// );

		this.timeRangeChange.emit(this.report.DataConfig.TimeFrame);
	}

	@Output() widgetConfigChange = new EventEmitter();
	onTypeChanged(e: 'Chart' | 'Summary card' | 'Data table' | 'Card') {
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}

		this._gridItem.Config.Type = e;

		// Seed contrast default when still unset and Widget color is on
		if (this.widgetAccentToken && this._gridItem.Config.UseContrastColors == null) {
			this._gridItem.Config.UseContrastColors = this.defaultUseContrastColorsForType(e);
		}

		if (e === 'Card') {
			if (this._gridItem.Config.ShowDelta == null) {
				this._gridItem.Config.ShowDelta = true;
			}
			if (this._gridItem.Config.Visual == null) {
				this._gridItem.Config.Visual = true;
			}
			if (!this._gridItem.Config.ChartDimension && this.measureBy?.length) {
				this.onViewDimensionChange(this.viewDimension || this.measureBy[0]);
				return;
			}
			this.widgetConfigChange.emit(this._gridItem);
			return;
		}

		delete this._gridItem.Config.ShowDelta;
		delete this._gridItem.Config.Visual;

		if (e === 'Chart' && !this._gridItem.Config.ChartDimension && this.measureBy?.length) {
			this.onViewDimensionChange(this.viewDimension || this.measureBy[0]);
			return;
		}

		this.widgetConfigChange.emit(this._gridItem);
	}

	onCardOptionToggle(key: 'ShowDelta' | 'Visual') {
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}
		this._gridItem.Config[key] = !this._gridItem.Config[key];
		this.widgetConfigChange.emit(this._gridItem);
	}

	/** Toggle contrast chrome + chartColors when Widget color is set. */
	onToggleUseContrastColors() {
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}
		if (!this.widgetAccentToken) {
			return;
		}
		this._gridItem.Config.UseContrastColors = !this.useContrastColors;
		this.widgetConfigChange.emit(this._gridItem);
	}

	/** Popover: pick global vs own TimeFrame for this widget. */
	onSetUseOwnTimeFrame(own: boolean) {
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}
		if (!!this._gridItem.Config.UseOwnTimeFrame === !!own) {
			return;
		}
		this._gridItem.Config.UseOwnTimeFrame = !!own;
		this.widgetConfigChange.emit(this._gridItem);
		this.applyEffectiveTimeFrameToReport();
		if (this.rptLoaded) {
			this.onReloadData();
		}
	}

	/** Widget color from app-color-picker — background tint; contrast chrome is optional (default by Type). */
	onAccentColorPicked(color: { Code?: string; Name?: string }) {
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}
		const code = (color?.Code || '').trim();
		if (!code || this._gridItem.Config.Accent?.Color === code) {
			delete this._gridItem.Config.Accent;
		} else {
			const next: { Color: string; Pattern?: string } = { Color: code };
			const pattern = this._gridItem.Config.Accent?.Pattern;
			if (pattern) {
				next.Pattern = pattern;
			}
			this._gridItem.Config.Accent = next;
			if (this._gridItem.Config.UseContrastColors == null) {
				this._gridItem.Config.UseContrastColors = this.defaultUseContrastColorsForType();
			}
		}
		this.widgetConfigChange.emit(this._gridItem);
	}

	onAccentPatternPicked(patternCode: string) {
		if (!this._gridItem.Config) {
			this._gridItem.Config = {};
		}
		if (!this._gridItem.Config.Accent?.Color) {
			return;
		}
		const code = (patternCode || '').trim();
		const next: { Color: string; Pattern?: string } = {
			Color: this._gridItem.Config.Accent.Color,
		};
		if (code) {
			next.Pattern = code;
		}
		this._gridItem.Config.Accent = next;
		this.widgetConfigChange.emit(this._gridItem);
	}

	onSummaryCardsChanged(m) {
		if (!this._gridItem.Config.SummaryCards) {
			this._gridItem.Config.SummaryCards = [];
		}

		let c = m.Title || m.Property;
		const index = this._gridItem.Config.SummaryCards.indexOf(c);
		if (index > -1) {
			this._gridItem.Config.SummaryCards.splice(index, 1);
		} else {
			this._gridItem.Config.SummaryCards.push(c);
		}

		this.widgetConfigChange.emit(this._gridItem);
	}
}
