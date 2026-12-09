import { getCardBgUrl, isMemberCardType, isProfileType } from './user-card.model';

describe('user-card.model', () => {
	it('getCardBgUrl uses base-relative ./assets paths', () => {
		expect(getCardBgUrl(null)).toBe('url(./assets/bg-layers.svg)');
		expect(getCardBgUrl({ id: '1', type: 'waves', title: 'W', color: 'primary' })).toBe('url(./assets/bg-layers-waves.svg)');
		expect(getCardBgUrl({ id: '2', type: 'unknown', title: 'U', color: 'primary' })).toBe('url(./assets/bg-layers.svg)');
	});

	it('getCardBgUrl prefers card.bgUrl', () => {
		expect(getCardBgUrl({ id: '1', type: 'waves', title: 'W', color: 'primary', bgUrl: './custom.svg' })).toBe('url(./custom.svg)');
		expect(getCardBgUrl({ id: '1', type: 'waves', title: 'W', color: 'primary', bgUrl: 'url(./wrapped.svg)' })).toBe('url(./wrapped.svg)');
	});

	it('isProfileType / isMemberCardType', () => {
		expect(isProfileType('profile')).toBe(true);
		expect(isProfileType('my-profile')).toBe(true);
		expect(isMemberCardType('member-card')).toBe(true);
		expect(isMemberCardType('voucher')).toBe(false);
	});
});
