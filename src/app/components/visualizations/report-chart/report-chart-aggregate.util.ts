/**
 * Re-aggregate already-grouped series values for statistic cards.
 * rawData rows are per Interval/CompareBy group with Measure Method applied;
 * the card needs one number across those rows.
 */
export function aggregateMeasureSeries(values: unknown[], method?: string | null): number {
	const nums = (values || [])
		.map((v) => (v == null || v === '' ? NaN : +v))
		.filter((n) => !Number.isNaN(n));
	if (!nums.length) return 0;

	const m = (method || 'sum').toLowerCase().trim();
	switch (m) {
		case 'max':
			return Math.max(...nums);
		case 'min':
			return Math.min(...nums);
		case 'average':
		case 'avg':
			return nums.reduce((a, b) => a + b, 0) / nums.length;
		case 'count':
		case 'count distinct':
			// Each cell is already a group count — sum across groups.
			return nums.reduce((a, b) => a + b, 0);
		case 'sum':
		default:
			return nums.reduce((a, b) => a + b, 0);
	}
}
