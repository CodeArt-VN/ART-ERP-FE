import {
	buildPartnerInfoRows,
	buildVisiblePartnerTabs,
	formatRelativeTime,
	isNoteActivity,
	partnerAvatarUrl,
	partnerHeadline,
	splitActivities,
} from './partner-profile.util';

describe('partner-profile.util', () => {
	describe('buildPartnerInfoRows', () => {
		it('omits empty fields and prefers WorkPhone', () => {
			const rows = buildPartnerInfoRows({
				Status: 'Hot',
				WorkPhone: '555',
				BillingPhone: '999',
				Email: 'a@b.c',
				CompanyName: '',
				BillingAddress: null,
				Website: 'https://x.io',
				Code: 'C01',
			});
			expect(rows.map((r) => r.key)).toEqual(['Status', 'Phone', 'Email', 'Website', 'Code']);
			expect(rows.find((r) => r.key === 'Phone')?.value).toBe('555');
		});

		it('includes Source only when name is provided', () => {
			const without = buildPartnerInfoRows({ Id: 1 }, '');
			expect(without.some((r) => r.key === 'Source')).toBe(false);
			const withSource = buildPartnerInfoRows({ Id: 1 }, 'Website');
			expect(withSource.find((r) => r.key === 'Source')?.value).toBe('Website');
		});
	});

	describe('isNoteActivity / splitActivities', () => {
		it('detects note markers', () => {
			expect(isNoteActivity({ TaskType: 'Note' })).toBe(true);
			expect(isNoteActivity({ DocumentType: 'notes' })).toBe(true);
			expect(isNoteActivity({ TaskType: 'Call' })).toBe(false);
		});

		it('splits notes from other activities', () => {
			const split = splitActivities([{ Id: 1, TaskType: 'Note' }, { Id: 2, TaskType: 'Call' }, { Id: 3, Name: 'memo' }]);
			expect(split.notes.map((n) => n.Id)).toEqual([1, 3]);
			expect(split.activities.map((a) => a.Id)).toEqual([2]);
		});
	});

	describe('buildVisiblePartnerTabs', () => {
		it('always includes Info when contact loaded', () => {
			const tabs = buildVisiblePartnerTabs({
				contactLoaded: true,
				activities: [],
				notes: [],
				deals: [],
				docs: [],
			});
			expect(tabs.map((t) => t.code)).toEqual(['info']);
		});

		it('expanded always shows Info then Activity Notes last', () => {
			const tabs = buildVisiblePartnerTabs({
				contactLoaded: true,
				expanded: true,
				activities: [],
				notes: [],
				deals: [],
				docs: [],
			});
			expect(tabs.map((t) => t.code)).toEqual(['info', 'activity', 'notes']);
		});

		it('puts Activity and Notes after Deals/Docs', () => {
			const tabs = buildVisiblePartnerTabs({
				contactLoaded: true,
				expanded: true,
				activities: [{ Id: 1 }],
				notes: [{ Id: 2 }],
				deals: [{ Id: 3 }],
				docs: [{ Id: 4 }],
			});
			expect(tabs.map((t) => t.code)).toEqual(['info', 'deals', 'docs', 'activity', 'notes']);
		});

		it('returns empty when contact not loaded', () => {
			expect(
				buildVisiblePartnerTabs({
					contactLoaded: false,
					activities: [{ Id: 1 }],
					notes: [],
					deals: [],
					docs: [],
				})
			).toEqual([]);
		});
	});

	describe('formatRelativeTime', () => {
		const now = new Date(2026, 2, 10, 12, 0, 0);
		it('formats recent minutes', () => {
			expect(formatRelativeTime(new Date(2026, 2, 10, 11, 45, 0), now)).toBe('15 mins ago');
		});
		it('formats yesterday', () => {
			expect(formatRelativeTime(new Date(2026, 2, 9, 12, 0, 0), now)).toBe('Yesterday');
		});
	});

	describe('headline / avatar', () => {
		it('builds title at company headline', () => {
			expect(partnerHeadline({ Title: 'Head of sales', CompanyName: 'Nordicsoft' })).toBe('Head of sales at Nordicsoft');
			expect(partnerHeadline({ CompanyName: 'Nordicsoft' })).toBe('Nordicsoft');
		});

		it('returns null when no photo, otherwise the url', () => {
			expect(partnerAvatarUrl(null)).toBeNull();
			expect(partnerAvatarUrl({ Avatar: 'https://img/a.png' })).toBe('https://img/a.png');
		});
	});
});
