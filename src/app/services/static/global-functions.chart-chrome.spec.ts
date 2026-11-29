import { lib } from './global-functions';

describe('lib chart chrome helpers', () => {
	it('colorWithAlpha converts hex and rgb', () => {
		expect(lib.colorWithAlpha('#fff', 0.5)).toBe('rgba(255, 255, 255, 0.5)');
		expect(lib.colorWithAlpha('#000000', 0.28)).toBe('rgba(0, 0, 0, 0.28)');
		expect(lib.colorWithAlpha('rgb(10, 20, 30)', 0.8)).toBe('rgba(10, 20, 30, 0.8)');
		expect(lib.colorWithAlpha('rgba(10, 20, 30, 1)', 0.2)).toBe('rgba(10, 20, 30, 0.2)');
	});

	it('mixCssColors blends toward primary', () => {
		expect(lib.mixCssColors('#ffffff', '#0000ff', 0)).toBe('rgb(255, 255, 255)');
		expect(lib.mixCssColors('#ffffff', '#0000ff', 1)).toBe('rgb(0, 0, 255)');
		expect(lib.mixCssColors('#ffffff', '#0000ff', 0.5)).toBe('rgb(128, 128, 255)');
	});

	it('chartTooltipGlass with contrast uses translucent tint so accent can bleed through', () => {
		spyOn(lib, 'getCssVariableValue').and.callFake((name: string) => {
			if (name === '--main-background-top') return '#f5f5f5';
			if (name === '--ion-color-primary') return '#3880ff';
			return '';
		});
		const glass = lib.chartTooltipGlass({
			text: '#ffffff',
			split: 'rgba(255,255,255,0.28)',
			background: 'transparent',
		});
		expect(glass.backgroundColor).toBe('rgba(255, 255, 255, 0.18)');
		expect(glass.textStyle.color).toBe('#ffffff');
		expect(glass.borderColor).toBe(lib.chartTooltipGlassBorderColor());
		expect(glass.borderColor).toMatch(/^rgba\(/);
		expect(glass.extraCssText).toContain('backdrop-filter');
		expect(glass.extraCssText).toContain('inset 0 1px 0');
		expect(glass.borderWidth).toBe(1);
	});

	it('chartTooltipGlass without contrast uses theme surface glass + theme text + glass edge', () => {
		spyOn(lib, 'getCssVariableValue').and.callFake((name: string) => {
			if (name === '--main-background-top') return '#1e1e1e';
			if (name === '--ion-text-color') return '#f0f0f0';
			if (name === '--ion-color-primary') return '#3880ff';
			if (name === '--menu-right-border-color') return '#444444';
			return '';
		});
		const glass = lib.chartTooltipGlass(null);
		expect(glass.backgroundColor).toBe('rgba(30, 30, 30, 0.72)');
		expect(glass.textStyle.color).toBe('#f0f0f0');
		expect(glass.borderColor).toBe(lib.chartTooltipGlassBorderColor());
		expect(glass.extraCssText).toContain('inset 0 1px 0');
	});

	it('chartTooltipGlassBorderColor tints white with primary', () => {
		spyOn(lib, 'getCssVariableValue').and.callFake((name: string) => {
			if (name === '--ion-color-primary') return '#0000ff';
			return '';
		});
		expect(lib.chartTooltipGlassBorderColor()).toBe('rgba(199, 199, 255, 0.28)');
	});

	it('chartTextColor prefers --ion-text-color over --ion-color-dark', () => {
		spyOn(lib, 'getCssVariableValue').and.callFake((name: string) => {
			if (name === '--ion-text-color') return '#eeeeee';
			if (name === '--ion-color-dark') return '#222222';
			return '';
		});
		expect(lib.chartTextColor()).toBe('#eeeeee');
	});

	it('cssColorLuminance distinguishes light and dark', () => {
		expect(lib.cssColorLuminance('#ffffff')).toBeGreaterThan(0.9);
		expect(lib.cssColorLuminance('#000000')).toBeLessThan(0.1);
		expect(lib.cssColorLuminance('rgba(245, 245, 245, 0.78)')).toBeGreaterThan(0.55);
	});

	it('applyChartTooltipGlass merges glass and preserves formatter', () => {
		const formatter = () => 'x';
		const option: any = {
			tooltip: {
				trigger: 'axis',
				formatter,
				backgroundColor: 'transparent',
				textStyle: { color: '#000000' },
				extraCssText: 'width:auto;',
			},
		};
		lib.applyChartTooltipGlass(option, { text: '#ffffff', background: 'transparent' });
		expect(option.tooltip.formatter).toBe(formatter);
		expect(option.tooltip.trigger).toBe('axis');
		expect(option.tooltip.backgroundColor).toBe('rgba(255, 255, 255, 0.18)');
		expect(option.tooltip.textStyle.color).toBe('#ffffff');
		expect(option.tooltip.extraCssText).toContain('backdrop-filter');
	});

	it('applyChartTooltipGlass skips when tooltip.show is false', () => {
		const option: any = { tooltip: { show: false, backgroundColor: '#000' } };
		lib.applyChartTooltipGlass(option, { text: '#fff' });
		expect(option.tooltip.show).toBe(false);
		expect(option.tooltip.backgroundColor).toBe('#000');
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
