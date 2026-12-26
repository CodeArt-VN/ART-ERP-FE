import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicStandaloneModule, ModalController, PopoverController } from '@ionic/angular';

import { HistoryLogPopoverComponent } from './history-log-popover.component';

describe('HistoryLogPopoverComponent', () => {
	let component: HistoryLogPopoverComponent;
	let fixture: ComponentFixture<HistoryLogPopoverComponent>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [HistoryLogPopoverComponent],
			imports: [IonicStandaloneModule],
			providers: [
				{ provide: PopoverController, useValue: { dismiss: () => Promise.resolve() } },
				{ provide: ModalController, useValue: { create: () => Promise.resolve({ present: () => Promise.resolve() }) } },
			],
		}).compileComponents();

		fixture = TestBed.createComponent(HistoryLogPopoverComponent);
		component = fixture.componentInstance;
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('caches displayItems so reverse() does not allocate a new array each read (NG0956)', () => {
		component.items = [
			{ Id: 2, Date: '2026-12-14T10:00:00Z' },
			{ Id: 1, Date: '2026-12-14T09:00:00Z' },
		];
		const first = component.displayItems;
		const second = component.displayItems;
		expect(first).toBe(second);
		expect(first.map((x) => x.Id)).toEqual([1, 2]);
	});

	it('rebuilds displayItems only when items input changes', () => {
		component.items = [{ Id: 1 }];
		const cached = component.displayItems;
		component.items = [{ Id: 1 }, { Id: 2 }];
		expect(component.displayItems).not.toBe(cached);
		expect(component.displayItems.map((x) => x.Id)).toEqual([2, 1]);
	});
});
