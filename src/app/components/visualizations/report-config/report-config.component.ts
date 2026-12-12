import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ItemReorderEventDetail } from '@ionic/angular/lazy';
import { Subject, Subscription, catchError, concat, distinctUntilChanged, of, switchMap, tap } from 'rxjs';
import { BIReport, ReportDataConfig } from 'src/app/interfaces/options-interface';
import { EnvService } from 'src/app/services/core/env.service';
import { DynamicScriptLoaderService } from 'src/app/services/custom/custom.service';
import { ReportService } from 'src/app/services/custom/report.service';
import { lib } from 'src/app/services/static/global-functions';
import { EVENT_TYPE } from 'src/app/services/static/event-type';
import { thirdPartyLibs } from 'src/app/services/static/thirdPartyLibs';
import { SYS_SchemaProvider } from 'src/app/services/static/services.service';

declare var ace: any;

/** Ace builds CDN (appcenter only ships a subset of theme-*.js). */
const ACE_BUILDS_CDN = 'https://cdn.jsdelivr.net/npm/ace-builds@1.35.1/src-min';
const ACE_THEME_LIGHT = 'ace/theme/chrome';
const ACE_THEME_DARK = 'ace/theme/tomorrow_night';

@Component({
	selector: 'app-report-config',
	templateUrl: './report-config.component.html',
	styleUrls: ['./report-config.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ReportConfigComponent implements OnInit {
	subscriptions: Subscription[] = []; //Subscriptions
	@Input() canEdit = false;
	@Input() canExport = false;
	@Input() canChangeReportConfig = false;
	@Input() canEditScript = false;
	@Output() exportData = new EventEmitter();

	form: FormGroup;
	_report: BIReport;
	selectedSchema: any;
	_dataset: any;
	_schemaList: any;
	_schemaDetailsList: any[] = [];
	_timePeriodList: any[] = [];
	_intervalDataSource: any[] = [];
	_measureMethodDataSource: any[] = [];
	_IDSchemaDataSource: any = {
		searchProvider: this.schemaService,
		loading: false,
		input$: new Subject<string>(),
		selected: [],
		items$: null,
		initSearch() {
			this.loading = false;
			this.items$ = concat(
				of(this.selected),
				this.input$.pipe(
					distinctUntilChanged(),
					tap(() => (this.loading = true)),
					switchMap((term) =>
						this.searchProvider.search({ Take: 20, Skip: 0, Keyword: term }).pipe(
							catchError(() => of([])), // empty list on error
							tap(() => (this.loading = false))
						)
					)
				)
			);
		},
	};
	constructor(
		public rpt: ReportService,
		public env: EnvService,
		public schemaService: SYS_SchemaProvider,
		public formBuilder: FormBuilder,
		public dynamicScriptLoaderService: DynamicScriptLoaderService,
		private cdr: ChangeDetectorRef
	) {
		this.pickerControl = this.formBuilder.group({
			Type: ['Relative'],
			Value: [null],
			Period: ['Day'],
			Amount: [1],
		});
	}

	ngOnInit() {
		this._intervalDataSource = [
			{ Code: 'Hour', Name: 'Hour' },
			{ Code: 'HourOfDay', Name: 'Hour of Day' },
			{ Code: 'Day', Name: 'Day' },
			{ Code: 'DayOfWeek', Name: 'Day of Week' },
			{ Code: 'Week', Name: 'Week' },
			{ Code: 'Month', Name: 'Month' },
			{ Code: 'Quater', Name: 'Quater' },
			{ Code: 'Year', Name: 'Year' },
		];
		this._measureMethodDataSource = [
			{ Code: 'count', Name: 'Count {0}', icon: '' },
			{ Code: 'count distinct', Name: 'Count DISTINCT {0}', icon: '' },
			{ Code: 'sum', Name: 'Sum of {0}', icon: '' },
			{ Code: 'max', Name: 'Max of {0}', icon: '' },
			{ Code: 'min', Name: 'Min of {0}', icon: '' },
			{ Code: 'average', Name: 'Average {0}', icon: '' },
		];

		this.subscriptions.push(
			this.env.getEvents().subscribe((data) => {
				if (data?.Code === EVENT_TYPE.APP.CHANGE_THEME) {
					// Wait for html.dark / html.light class to settle (same delay as e-chart).
					setTimeout(() => this.applyAceTheme(), 100);
				}
			})
		);
	}

	ngAfterViewInit() {
		// The DOM is fully loaded here
		// You can access DOM elements and run your code
		this.loadAceEditor();
		document.addEventListener('fullscreenchange', this.onFullscreenChange);
		document.addEventListener('webkitfullscreenchange', this.onFullscreenChange);
	}

	/** Tracks which wrap is fullscreen so the expand/contract icon updates. */
	aceFullscreenEl: HTMLElement | null = null;

	private onFullscreenChange = () => {
		this.aceFullscreenEl = (document.fullscreenElement || (document as any).webkitFullscreenElement || null) as HTMLElement | null;
		this.chartConfigEditor?.resize?.();
		this.chartScriptEditor?.resize?.();
		this.cdr.detectChanges();
	};

	isElementFullscreen(el: HTMLElement | null | undefined): boolean {
		return !!el && this.aceFullscreenEl === el;
	}

	toggleAceFullscreen(wrapEl: HTMLElement, editor?: any): void {
		if (!wrapEl) return;
		const active = (document.fullscreenElement || (document as any).webkitFullscreenElement) as HTMLElement | null;
		if (active === wrapEl) {
			const doc: any = document;
			(doc.exitFullscreen || doc.webkitExitFullscreen)?.call(document);
			return;
		}
		const req = (wrapEl as any).requestFullscreen || (wrapEl as any).webkitRequestFullscreen;
		req?.call(wrapEl);
		setTimeout(() => editor?.resize?.(), 50);
	}

	//destroy before leave
	ngOnDestroy() {
		this.dismissPopover();

		document.removeEventListener('fullscreenchange', this.onFullscreenChange);
		document.removeEventListener('webkitfullscreenchange', this.onFullscreenChange);

		this.chartConfigEditor?.destroy?.();
		this.chartConfigEditor?.container?.remove?.();

		this.chartScriptEditor?.destroy?.();
		this.chartScriptEditor?.container?.remove?.();

		//Unsubscribe all
		this.subscriptions.forEach((subscription) => subscription.unsubscribe());
	}

	/** Report Id to find report config */
	_reportId: number;
	@Input() set reportId(v: number) {
		if (v) {
			this._reportId = v;
			let temp = this.rpt.getReport(this._reportId);
			if (temp) {
				this._report = lib.cloneObject(temp);

				this._timePeriodList = lib.cloneObject(this.rpt.commonOptions.timeConfigPeriod);
				const periodAgoKeys: Record<string, string> = {
					Minute: 'Minutes ago',
					Hour: 'Hours ago',
					Day: 'Days ago',
					Week: 'Weeks ago',
					Month: 'Months ago',
					Year: 'Years ago',
				};
				this._timePeriodList.forEach((p) => {
					p.name = periodAgoKeys[p.code] || `${p.name} ago`;
				});
			}
		}
		this.buildForm(this._report?.DataConfig);
		let schema = this._report?.DataConfig?.Schema;
		if (schema?.Id) {
			this._IDSchemaDataSource.selected.push(schema);
			this.changeSchema(schema);
		}
		this._IDSchemaDataSource.initSearch();
	}

	refresh() {
		this.reportId = this._reportId;
	}

	changeSchema(e) {
		if (e?.Id) {
			this.form.get('Schema').setValue({
				Id: e?.Id,
				Type: e?.Type,
				Code: e?.Code,
				Name: e?.Name,
			});
			this.schemaService.getAnItem(e.Id).then((data: any) => {
				if (data) {
					this.selectedSchema = data;
					this._schemaDetailsList = data.Fields;
				}
			});
		} else {
			this.selectedSchema = null;
			this._schemaDetailsList = [];
			this.buildForm(null);
		}
	}

	setTransform(filter) {
		this.form.get('Transform').setValue({ Filter: filter });
	}

	onChange(event) {
		console.log(this.form.getRawValue());
	}

	PatchFormArrayValue(array, type) {
		let groups = new FormArray([]);
		let group: any = {};
		if (array) {
			array.forEach((c) => {
				if (type == 'MeasureBy') {
					group = this.formBuilder.group({
						Property: [''],
						Method: [''],
						Title: [''],
					});
				} else if (type == 'CompareBy') {
					group = this.formBuilder.group({
						Property: [''],
						Title: [''],
					});
				}
				let keys = Object.keys(c);
				keys.forEach((key) => {
					if (group.get(key)) group.get(key).setValue(c[key]);
				});
				groups.push(group);
			});
		}
		return groups;
	}
	buildForm(c: ReportDataConfig) {
		//c: ReportDataConfig
		if (!c) {
			c = {
				TimeFrame: {
					From: {
						Type: 'Relative',
						IsPastDate: true,
						Period: 'Day',
						Amount: 1,
					},
					To: {
						Type: 'Relative',
						IsPastDate: true,
						Period: 'Day',
						Amount: 0,
					},
				},
				CompareTo: {
					Type: 'Relative',
					IsPastDate: true,
					Period: 'Day',
					Amount: 0,
				},
				Schema: null,
				Transform: {
					Filter: {
						Dimension: 'logical',
						Operator: 'AND',
					},
				},

				CompareBy: [],
				MeasureBy: [],
			};
		}
		this.form = this.formBuilder.group({
			Schema: this.formBuilder.group({
				Id: [c.Schema?.Id],
				Type: [c.Schema?.Type],
				Code: [c.Schema?.Code],
				Name: [c.Schema?.Name],
			}),
			TimeFrame: this.formBuilder.group({
				Dimension: [c.TimeFrame?.Dimension],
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
			CompareTo: this.formBuilder.group({
				Type: [c?.CompareTo?.Type],
				IsPastDate: [c.CompareTo?.IsPastDate],
				Period: [c.CompareTo?.Period],
				Amount: [c.CompareTo?.Amount],
				Value: [c.CompareTo?.Value],
			}),
			Interval: this.formBuilder.group({
				Property: [c.Interval?.Property],
				Type: [c.Interval?.Type],
				Title: [c.Interval?.Title],
			}),
			CompareBy: this.PatchFormArrayValue(c.CompareBy, 'CompareBy'),
			MeasureBy: this.PatchFormArrayValue(c.MeasureBy, 'MeasureBy'),
			Transform: this.formBuilder.group({
				Filter: [''],
			}),
		});
		let filter = this._report?.DataConfig?.Transform?.Filter;
		if (filter) this.form.get('Transform.Filter').setValue(filter);

		// let notGroupList = ['MeasureBy', 'CompareBy', 'Interval', 'Transform', 'Schema', 'ReprotInfo'];

		// let keys = Object.keys(c);
		// let group: any = {};
		// keys.forEach(key => {

		// 	if (typeof c[key] === 'object' && notGroupList.findIndex(d => d == key) == -1) {
		// 		if (Array.isArray(c[key])) {
		// 			for (let idx = 0; idx < c[key].length; idx++) {
		// 				const cObject = c[key][idx];
		// 				let cGroup = this.buildForm(cObject);
		// 				group[key] = new FormArray([]);
		// 				group[key].push(cGroup);
		// 			}
		// 		}
		// 		else {
		// 			group[key] = this.buildForm(c[key]);
		// 		}
		// 	}
		// 	else {
		// 		group[key] = new FormControl(c[key]);
		// 	}
		// });
		// return new FormGroup(group);
	}

	@ViewChild('popoverPub') popoverPub;
	isOpenPopover = false;
	isOpenDatePicker = false;
	listControls: any;
	formGroup: any;
	tempForm: any;
	pickerGroupName: string;
	pickerControl: FormGroup;

	dismissDatePicker(_apply?: boolean): void {
		this.isOpenDatePicker = false;
	}

	segmentTimeframeChanged(_e: unknown): void {}

	pickDate(_config: unknown): void {}

	presentPopover(event, fg, groupName) {
		this.pickerGroupName = groupName;
		this.formGroup = fg;
		this.isOpenPopover = true;
		this.popoverPub.event = event;
	}

	@ViewChild('popover') popover;

	addNewForm(e, type) {
		let group = this.formBuilder.group({
			Property: [''],
			Title: [''],
		});
		if (type == 'MeasureBy') {
			let groupMeasure = this.formBuilder.group({
				...group.controls,
				Method: [''],
			});
			let measureBy = this.form.get('MeasureBy') as FormArray;
			measureBy.push(groupMeasure);
			this.presentPopover(e, groupMeasure, 'MeasureBy');
		} else if (type == 'CompareBy') {
			let compareBy = this.form.get('CompareBy') as FormArray;
			compareBy.push(group);
			this.presentPopover(e, group, 'CompareBy');
		}
	}

	removeForm(e, fg, parentForm): void {
		e.preventDefault();
		e.stopPropagation?.();
		if (parentForm instanceof FormArray) {
			let index = parentForm.controls?.indexOf(fg);
			if (index !== -1) {
				parentForm.removeAt(index);
			}
		} else {
			let index = parentForm.indexOf(fg);
			if (index !== -1) {
				parentForm.removeAt(index);
			}
		}
	}

	clearChartInterval(e?: Event): void {
		e?.preventDefault();
		e?.stopPropagation();
		this.form.get('Interval')?.patchValue({
			Property: null,
			Type: null,
			Title: null,
		});
	}

	sortingCompareBy = false;
	sortingMeasureBy = false;

	toggleSort(arrayName: 'CompareBy' | 'MeasureBy'): void {
		if (arrayName === 'CompareBy') {
			this.sortingCompareBy = !this.sortingCompareBy;
		} else {
			this.sortingMeasureBy = !this.sortingMeasureBy;
		}
	}

	doReorder(ev: CustomEvent<ItemReorderEventDetail>, arrayName: 'CompareBy' | 'MeasureBy'): void {
		const formArray = this.form.get(arrayName) as FormArray;
		if (!formArray) {
			ev.detail.complete();
			return;
		}
		// Same pattern as close-order / putaway: complete() reorders FormArray.controls in place.
		ev.detail.complete(formArray.controls);
	}

	dismissPopover(apply: boolean = false) {
		if (!this.isOpenPopover) return;

		if (!apply) {
			// this.form.patchValue(this._reportConfig?.DataConfig);
			this.buildForm(this._report?.DataConfig);
		} else {
			this._report.DataConfig = this.form.getRawValue();
			this.onRunReport();
		}
		this.isOpenPopover = false;
	}

	@Output() runReport = new EventEmitter();
	onRunReport() {
		this.updateDataConfig();
		this.runReport.emit(this._report);
	}

	@Output() save = new EventEmitter();
	onSave() {
		this.updateDataConfig();
		this.save.emit(this._report);
	}

	updateDataConfig() {
		this._report.DataConfig = this.form.getRawValue();
		if (this.chartConfigEditor) {
			let value = this.chartConfigEditor.getValue();
			this.rpt.updateChartConfigFromScript(this._report, value);
		}

		if (this.chartScriptEditor) {
			let value = this.chartScriptEditor.getValue();
			this._report.ChartScript = value;
		}
	}

	onExportData() {
		this.exportData.emit();
	}

	loadAceEditor() {
		if (typeof ace !== 'undefined') this.initAce();
		else
			this.dynamicScriptLoaderService
				.loadResources(thirdPartyLibs.aceEditor.source)
				.then(() => this.initAce())
				.catch((error) => console.error('Error loading script', error));
	}

	chartConfigId = 'chartConfigEditor' + lib.generateUID();
	chartConfigEditor;
	chartScriptId = 'chartScriptEditor' + lib.generateUID();
	chartScriptEditor;

	/** Dark when html has .dark, or system preference when neither .dark nor .light is set. */
	isDarkTheme(): boolean {
		const root = document.documentElement;
		if (root.classList.contains('dark')) return true;
		if (root.classList.contains('light')) return false;
		return !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
	}

	resolveAceTheme(): string {
		return this.isDarkTheme() ? ACE_THEME_DARK : ACE_THEME_LIGHT;
	}

	/** Point Ace module loader at jsDelivr — appcenter CDN is missing most theme-*.js files. */
	private configureAcePaths(): void {
		if (typeof ace === 'undefined') return;
		ace.config.set('basePath', ACE_BUILDS_CDN);
		ace.config.set('modePath', ACE_BUILDS_CDN);
		ace.config.set('themePath', ACE_BUILDS_CDN);
		ace.config.set('workerPath', ACE_BUILDS_CDN);
	}

	applyAceTheme(): void {
		this.configureAcePaths();
		const theme = this.resolveAceTheme();
		[this.chartConfigEditor, this.chartScriptEditor].forEach((editor) => {
			if (editor) editor.setTheme(theme);
		});
	}

	initAce() {
		this.configureAcePaths();
		const theme = this.resolveAceTheme();

		if (document.querySelector('#' + this.chartConfigId) != null) {
			this.chartConfigEditor = ace.edit(this.chartConfigId);
			this.chartConfigEditor.maxLines = Infinity;
			this.chartConfigEditor.session.setMode('ace/mode/javascript');
			this.chartConfigEditor.setTheme(theme);
			this.bindAceFullscreenShortcut(this.chartConfigEditor);
			this.chartConfigEditor.session.on('change', function (delta) {});
		}

		if (document.querySelector('#' + this.chartScriptId) != null) {
			this.chartScriptEditor = ace.edit(this.chartScriptId);
			this.chartScriptEditor.session.setMode('ace/mode/javascript');
			this.chartScriptEditor.setTheme(theme);
			this.chartScriptEditor.maxLines = Infinity;
			this.bindAceFullscreenShortcut(this.chartScriptEditor);
			this.chartScriptEditor.session.on('change', function (delta) {});
		}
	}

	/** Ctrl/Cmd+Shift+F — same shortcut as before; toggles the wrap that holds the button. */
	private bindAceFullscreenShortcut(editor: any): void {
		if (!editor) return;
		const self = this;
		editor.commands.addCommand({
			name: 'fullScreen',
			bindKey: { win: 'Ctrl-Shift-f', mac: 'Command-Shift-f' },
			exec: function (ed) {
				const wrap = ed?.container?.closest?.('.ace-editor-wrap') as HTMLElement;
				if (wrap) self.toggleAceFullscreen(wrap, ed);
			},
		});
	}
}
