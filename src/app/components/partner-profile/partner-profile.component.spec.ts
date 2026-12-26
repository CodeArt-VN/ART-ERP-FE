import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { IonicStandaloneModule, ActionSheetController, NavController } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { PartnerProfileComponent } from './partner-profile.component';
import {
	CRM_ActivityProvider,
	CRM_ContactProvider,
	CRM_ContractProvider,
	CRM_OpportunityProvider,
} from 'src/app/services/static/services.service';

describe('PartnerProfileComponent', () => {
	let component: PartnerProfileComponent;
	let fixture: ComponentFixture<PartnerProfileComponent>;
	let contactProvider: { getAnItem: jasmine.Spy };
	let activityProvider: { read: jasmine.Spy };
	let opportunityProvider: { read: jasmine.Spy };
	let contractProvider: { read: jasmine.Spy };

	beforeEach(waitForAsync(() => {
		contactProvider = { getAnItem: jasmine.createSpy('getAnItem').and.resolveTo({ Id: 1, Name: 'Jake', Email: 'j@x.io', WorkPhone: '555' }) };
		activityProvider = { read: jasmine.createSpy('read').and.resolveTo({ data: [{ Id: 10, TaskType: 'Call', Name: 'Follow up' }] }) };
		opportunityProvider = { read: jasmine.createSpy('read').and.resolveTo({ data: [{ Id: 20, Name: 'Deal A' }] }) };
		contractProvider = { read: jasmine.createSpy('read').and.resolveTo({ data: [] }) };

		TestBed.configureTestingModule({
			declarations: [PartnerProfileComponent],
			imports: [IonicStandaloneModule, TranslateModule.forRoot()],
			providers: [
				{ provide: CRM_ContactProvider, useValue: contactProvider },
				{ provide: CRM_ActivityProvider, useValue: activityProvider },
				{ provide: CRM_OpportunityProvider, useValue: opportunityProvider },
				{ provide: CRM_ContractProvider, useValue: contractProvider },
				{ provide: ActionSheetController, useValue: { create: () => Promise.resolve({ present: () => Promise.resolve() }) } },
				{ provide: NavController, useValue: { navigateForward: jasmine.createSpy('navigateForward') } },
			],
		}).compileComponents();

		fixture = TestBed.createComponent(PartnerProfileComponent);
		component = fixture.componentInstance;
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('loads contact and builds info rows in collapsed layout', fakeAsync(() => {
		component.contactId = 1;
		component.layout = 'collapsed';
		component.ngOnChanges({
			contactId: { currentValue: 1, previousValue: null, firstChange: true, isFirstChange: () => true },
		});
		tick();
		expect(contactProvider.getAnItem).toHaveBeenCalledWith(1);
		expect(component.item?.Name).toBe('Jake');
		expect(component.infoRows.some((r) => r.key === 'Email')).toBe(true);
		expect(activityProvider.read).not.toHaveBeenCalled();
	}));

	it('loads related lists and shows dynamic tabs when expanded', fakeAsync(() => {
		component.contactId = 1;
		component.layout = 'expanded';
		component.ngOnChanges({
			contactId: { currentValue: 1, previousValue: null, firstChange: true, isFirstChange: () => true },
			layout: { currentValue: 'expanded', previousValue: null, firstChange: true, isFirstChange: () => true },
		});
		tick();
		expect(activityProvider.read).toHaveBeenCalled();
		expect(opportunityProvider.read).toHaveBeenCalled();
		expect(component.tabs.map((t) => t.code)).toEqual(['info', 'deals', 'activity', 'notes']);
	}));

	it('emits expand with contact id', fakeAsync(() => {
		const spy = jasmine.createSpy('expand');
		component.expand.subscribe(spy);
		component.item = { Id: 5, Name: 'X' };
		component.contactId = 5;
		component.onExpand();
		expect(spy).toHaveBeenCalledWith({ contactId: 5, contact: component.item });
	}));
});
