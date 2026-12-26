import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { ColorPickerComponent } from './color-picker.component';

describe('ColorPickerComponent', () => {
	let component: ColorPickerComponent;
	let fixture: ComponentFixture<ColorPickerComponent>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [ColorPickerComponent],
			imports: [IonicStandaloneModule],
		}).compileComponents();

		fixture = TestBed.createComponent(ColorPickerComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('palette prepends No color when allowNone', () => {
		expect(component.palette[0].Code).toBe('primary');
		component.allowNone = true;
		component.ngOnChanges({
			allowNone: {
				currentValue: true,
				previousValue: false,
				firstChange: false,
				isFirstChange: () => false,
			},
		});
		expect(component.palette[0]).toEqual({ Code: '', Name: 'No color' });
		expect(component.palette.length).toBe(component.items.length + 1);
	});
});
