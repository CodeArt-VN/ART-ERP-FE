import { aggregateMeasureSeries } from './report-chart-aggregate.util';

describe('aggregateMeasureSeries', () => {
	const series = [10, 20, 30];

	it('sums by default and for sum', () => {
		expect(aggregateMeasureSeries(series)).toBe(60);
		expect(aggregateMeasureSeries(series, 'sum')).toBe(60);
	});

	it('returns max / min', () => {
		expect(aggregateMeasureSeries(series, 'max')).toBe(30);
		expect(aggregateMeasureSeries(series, 'min')).toBe(10);
	});

	it('averages for average / avg', () => {
		expect(aggregateMeasureSeries(series, 'average')).toBe(20);
		expect(aggregateMeasureSeries(series, 'avg')).toBe(20);
	});

	it('sums for count and count distinct (group counts)', () => {
		expect(aggregateMeasureSeries([2, 3, 5], 'count')).toBe(10);
		expect(aggregateMeasureSeries([2, 3, 5], 'count distinct')).toBe(10);
	});

	it('ignores null / empty / non-numeric and returns 0 for empty', () => {
		expect(aggregateMeasureSeries([null, '', 'x', 5], 'sum')).toBe(5);
		expect(aggregateMeasureSeries([], 'max')).toBe(0);
		expect(aggregateMeasureSeries(null as any, 'min')).toBe(0);
	});
});
