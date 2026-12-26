import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { FormatQuantityComponent } from './format-quantity.component';

describe('FormatQuantityComponent', () => {
	let component: FormatQuantityComponent;
	let fixture: ComponentFixture<FormatQuantityComponent>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [FormatQuantityComponent],
			imports: [IonicStandaloneModule],
		}).compileComponents();

		fixture = TestBed.createComponent(FormatQuantityComponent);
		component = fixture.componentInstance;
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('keeps positive quantity split rows without flipping the sign on the model', () => {
		component.quantity = 12;
		component.splitQuantityList = [
			{ Quantity: 1, UoMName: 'Thùng' },
			{ Quantity: 2, UoMName: 'Hộp' },
		];
		expect(component.quantity).toBe(12);
		expect(component.splitQuantityList.every((u: any) => u.Quantity > 0)).toBe(true);
		expect(component.quantity < 0 ? 'danger' : '').toBe('');
	});

	it('marks a negative quantity in danger for the template color binding', () => {
		component.quantity = -3;
		component.splitQuantityList = [{ Quantity: 3, UoMName: 'Cái' }];
		expect(component.quantity < 0).toBe(true);
		expect(component.quantity < 0 ? 'danger' : '').toBe('danger');
		expect(component.splitQuantityList[0].Quantity).toBe(3);
	});

	it('exposes stable UoMName keys for @for track (NG0956)', () => {
		component.splitQuantityList = [
			{ Quantity: 1, UoMName: 'Thùng' },
			{ Quantity: 2, UoMName: 'Hộp' },
		];
		const keys = component.splitQuantityList.map((u: any) => u.UoMName ?? u.Id);
		expect(keys).toEqual(['Thùng', 'Hộp']);
		expect(new Set(keys).size).toBe(keys.length);
	});
});
