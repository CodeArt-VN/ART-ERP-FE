import { PartnerProfilePopoverComponent } from './partner-profile-popover.component';

describe('PartnerProfilePopoverComponent', () => {
	it('expand switches layout in place without dismissing', async () => {
		const el = { classList: { add: jasmine.createSpy('add') } };
		const popoverCtrl = {
			dismiss: jasmine.createSpy('dismiss'),
			getTop: jasmine.createSpy('getTop').and.resolveTo(el),
		};
		const cmp = new PartnerProfilePopoverComponent(popoverCtrl as any);
		cmp.layout = 'collapsed';
		cmp.contactId = 1;

		await cmp.onExpand({ contactId: 1, contact: { Id: 1, Name: 'Jake' } });

		expect(cmp.layout).toBe('expanded');
		expect(cmp.contact?.Name).toBe('Jake');
		expect(popoverCtrl.dismiss).not.toHaveBeenCalled();
		expect(el.classList.add).toHaveBeenCalledWith('partner-profile-popover-expanded');
		expect(cmp.hostExpanded).toBe(true);
	});

	it('collapse switches layout back without dismissing', async () => {
		const el = { classList: { add: jasmine.createSpy('add'), remove: jasmine.createSpy('remove') } };
		const popoverCtrl = {
			dismiss: jasmine.createSpy('dismiss'),
			getTop: jasmine.createSpy('getTop').and.resolveTo(el),
		};
		const cmp = new PartnerProfilePopoverComponent(popoverCtrl as any);
		cmp.layout = 'expanded';
		await cmp.onCollapse();
		expect(cmp.layout).toBe('collapsed');
		expect(el.classList.remove).toHaveBeenCalledWith('partner-profile-popover-expanded');
		expect(popoverCtrl.dismiss).not.toHaveBeenCalled();
	});

	it('close dismisses the popover', () => {
		const popoverCtrl = { dismiss: jasmine.createSpy('dismiss'), getTop: jasmine.createSpy('getTop') };
		const cmp = new PartnerProfilePopoverComponent(popoverCtrl as any);
		cmp.dismiss();
		expect(popoverCtrl.dismiss).toHaveBeenCalledWith(null, 'close');
	});
});
