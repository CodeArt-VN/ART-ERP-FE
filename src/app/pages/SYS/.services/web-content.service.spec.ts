import { WEB_ContentService } from './web-content.service';

describe('WEB_ContentService', () => {
	it('getAnItemByURL calls WEB/Content/GetAnItemByURL', async () => {
		const connect = jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve({ Id: 1 }) });
		const svc = Object.create(WEB_ContentService.prototype) as WEB_ContentService;
		(svc as any).commonService = { connect };
		const query = { url: '/help/foo', language: 'vi-VN' };
		await svc.getAnItemByURL(query);
		expect(connect).toHaveBeenCalledWith('GET', 'WEB/Content/GetAnItemByURL', query);
	});
});