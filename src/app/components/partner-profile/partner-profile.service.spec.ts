import { PartnerProfileService } from './partner-profile.service';
import { PartnerProfilePopoverComponent } from './partner-profile-popover.component';

describe('PartnerProfileService', () => {
	let service: PartnerProfileService;
	let popoverCtrl: { create: jasmine.Spy };
	let popover: { present: jasmine.Spy };

	beforeEach(() => {
		popover = {
			present: jasmine.createSpy('present').and.resolveTo(undefined),
		};
		popoverCtrl = {
			create: jasmine.createSpy('create').and.resolveTo(popover),
		};
		service = new PartnerProfileService(popoverCtrl as any);
	});

	it('openCollapsed presents collapsed popover with contactId', async () => {
		const ev = { type: 'click' };
		await service.openCollapsed(ev, { contactId: 42 });
		expect(popoverCtrl.create).toHaveBeenCalledWith(
			jasmine.objectContaining({
				component: PartnerProfilePopoverComponent,
				event: ev,
				cssClass: 'partner-profile-popover',
				componentProps: jasmine.objectContaining({ contactId: 42, layout: 'collapsed' }),
			})
		);
		expect(popover.present).toHaveBeenCalled();
	});

	it('openCollapsed does not open a second overlay on its own', async () => {
		await service.openCollapsed({} as any, { contactId: 7 });
		expect(popoverCtrl.create).toHaveBeenCalledTimes(1);
	});

	it('openExpanded presents the same popover already expanded', async () => {
		await service.openExpanded({} as any, { contactId: 9 });
		expect(popoverCtrl.create).toHaveBeenCalledWith(
			jasmine.objectContaining({
				component: PartnerProfilePopoverComponent,
				cssClass: 'partner-profile-popover partner-profile-popover-expanded',
				componentProps: jasmine.objectContaining({ contactId: 9, layout: 'expanded' }),
			})
		);
	});

	it('skips open when no contact id', async () => {
		await service.openCollapsed({} as any, {});
		await service.openExpanded({} as any, {});
		expect(popoverCtrl.create).not.toHaveBeenCalled();
	});
});
