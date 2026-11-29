import { lib } from './global-functions';

describe('lib chart chrome helpers', () => {
	it('colorWithAlpha converts hex and rgb', () => {
		expect(lib.colorWithAlpha('#fff', 0.5)).toBe('rgba(255, 255, 255, 0.5)');
		expect(lib.colorWithAlpha('#000000', 0.28)).toBe('rgba(0, 0, 0, 0.28)');
		expect(lib.colorWithAlpha('rgb(10, 20, 30)', 0.8)).toBe('rgba(10, 20, 30, 0.8)');
		expect(lib.colorWithAlpha('rgba(10, 20, 30, 1)', 0.2)).toBe('rgba(10, 20, 30, 0.2)');
	});

	it('applyChartChromeColors paints text axis split title graphic and background', () => {
		const option: any = {
			backgroundColor: '#111',
			textStyle: { color: '#222' },
			title: { text: 'Total', textStyle: { color: '#000' } },
			graphic: [{ type: 'text', style: { text: '99', fill: '#111' } }],
			legend: { textStyle: { color: '#333' } },
			xAxis: { axisLabel: { color: '#444' }, splitLine: { show: false } },
			yAxis: {
				axisLabel: { color: '#555' },
				splitLine: { lineStyle: { color: '#666' } },
			},
			series: [{ type: 'pie', label: { show: true, color: '#777' } }],
		};

		lib.applyChartChromeColors(option, {
			text: '#ffffff',
			axis: 'rgba(255, 255, 255, 0.82)',
			split: 'rgba(255, 255, 255, 0.28)',
			background: 'transparent',
		});

		expect(option.backgroundColor).toBe('transparent');
		expect(option.textStyle.color).toBe('#ffffff');
		expect(option.title.textStyle.color).toBe('#ffffff');
		expect(option.graphic[0].style.fill).toBe('#ffffff');
		expect(option.legend.textStyle.color).toBe('rgba(255, 255, 255, 0.82)');
		expect(option.xAxis.axisLabel.color).toBe('rgba(255, 255, 255, 0.82)');
		expect(option.yAxis.axisLabel.color).toBe('rgba(255, 255, 255, 0.82)');
		expect(option.yAxis.splitLine.lineStyle.color).toBe('rgba(255, 255, 255, 0.28)');
		expect(option.series[0].label.color).toBe('#ffffff');
	});
});
