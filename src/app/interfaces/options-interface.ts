//Wiget interface
//{"x":0,"y":4,"cols":3,"rows":1,"IDReport":7,"Id":0, WidgetConfig: { ViewDimension: 'CalcTotal'}},
export interface Widget {
	x?: number;
	y?: number;
	cols?: number;
	rows?: number;
	Id?: number;
	IDReport?: number;
	Config?: WidgetConfig;
}

//Widget config interface
export interface WidgetConfig {
	/** Widget kind — Chart | Summary card | Data table | Card. Chart geometry stays on the report. */
	Type?: 'Chart' | 'Summary card' | 'Data table' | 'Card';
	ChartDimension?: string;
	SummaryCards?: string[];
	/** Card only: show % delta vs comparison period. */
	ShowDelta?: boolean;
	/** Card only: show report chart (app-e-chart / ChartConfig) under the KPI value. */
	Visual?: boolean;
	/**
	 * Widget background: Ionic color Code + optional pattern (QR wallet bg-layers).
	 * Pattern: default | profile | member-card | voucher | insurance | waves
	 */
	Accent?: { Color?: string; Pattern?: string };
	/**
	 * When dashboard UseGlobalTimeFrame is on, this widget keeps its own TimeFrame control
	 * and ignores the dashboard-wide TimeFrame for queries.
	 */
	UseOwnTimeFrame?: boolean;
	Layout?: any;
}

export interface BIReport extends Schema {
	DataConfig?: ReportDataConfig;
	ChartConfig?: any;
	ChartConfigScript?: string;
	ChartScript?: string;
	MockDataAPI?: string;
	Dimensions?: string[];
	viewDimension?: string;
}

export interface ReportDataConfig {
	TimeFrame: TimeFrame;
	CompareTo?: TimeConfig;
	Schema: Schema;
	Transform?: Transform;
	Interval?: SchemaDetail;
	CompareBy: SchemaDetail[];
	MeasureBy: SchemaDetail[];
	/** Default sort for query result / table view. Method: asc | desc */
	OrderBy?: SchemaDetail[];
}

export interface ReportGlobalOptions {
	TimeFrame?: TimeFrame;
}

export interface Schema {
	Type?: string;
	Id?: number;
	Code?: string;
	Name?: string;
	Remark?: string;
	Icon?: string;
	Color?: string;
	ModifiedDate?: number | string | Date;
	DataFetchDate?: number | string | Date;

	Fields?: SchemaDetail[];
}

export interface TimeFrame {
	Dimension?: string;
	From?: TimeConfig;
	To?: TimeConfig;
}

export interface TimeConfig {
	/**
	 * Relative or absolute time
	 */
	Type: string;

	/**
	 * If relative time
	 */
	IsPastDate?: boolean;
	/**
	 * If relative time
	 */
	Period?: string;
	/**
	 * If relative time
	 */
	Amount?: number;

	/**
	 * If absolute time
	 */
	Value?: Date;

	/**
	 * If null
	 */
	IsNull?: boolean;
}

export interface Transform {
	Filter?: FilterConfig;
	Sort?: SortConfig[];
}

export interface SortConfig {
	Dimension?: string;
	Order?: 'ASC' | 'DESC' | '';

	Format?: 'string';
}

export interface FilterConfig {
	Dimension?: string;
	Operator?: string;
	Value?: string;

	Logicals?: FilterConfig[];
}

export interface SchemaDetail {
	IDSchema?: number;
	Id?: number;
	PropertyType?: string;
	DataType?: string;
	Format?: string;
	Aggregate?: string;
	Icon?: string;
	Color?: string;
	Code?: string;
	Name?: string;
	Remark?: string;

	Sort?: number;

	//For UI only
	Title?: string;
	Property?: string;
	Type?: string;
	Method?: string;

	Value?: any; //To show in UI only
	ComparitionValue?: any; //To show in UI only
}
