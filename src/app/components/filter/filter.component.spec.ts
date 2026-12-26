import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { FilterComponent } from './filter.component';

describe('FilterComponent', () => {
	let component: FilterComponent;
	let fixture: ComponentFixture<FilterComponent>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [FilterComponent],
			imports: [IonicStandaloneModule, ReactiveFormsModule],
		}).compileComponents();

		fixture = TestBed.createComponent(FilterComponent);
		component = fixture.componentInstance;
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('keeps a stable rootList identity across rebuilds of the same form instance', () => {
		component.item = { Dimension: 'logical', Operator: 'AND', Logicals: [] };
		const list = component.rootList;
		expect(list.length).toBe(1);
		expect(list[0]).toBe(component.form);
		const again = component.rootList;
		expect(again).toBe(list);
	});

	it('replaces rootList when the filter item rebuilds the form', () => {
		component.item = { Dimension: 'logical', Operator: 'AND', Logicals: [] };
		const first = component.rootList;
		component.item = { Dimension: 'logical', Operator: 'OR', Logicals: [] };
		expect(component.rootList).not.toBe(first);
		expect(component.rootList[0]).toBe(component.form);
	});
});
