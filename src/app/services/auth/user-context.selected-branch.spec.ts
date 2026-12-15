import { of } from 'rxjs';
import { UserContextService } from './user-context.service';

describe('UserContextService working branch', () => {
	function make(saved: Record<string, any>, app: any) {
		const cache = {
			app,
			tracking: () => of(false),
			get: async (key: string) => (Object.prototype.hasOwnProperty.call(saved, key) ? saved[key] : null),
			set: async () => undefined,
			setRoot: async () => undefined,
		};
		const svc = new UserContextService(cache as any);
		return { svc, cache };
	}

	it('replaces the previous user branch with the branch stored for the new user', async () => {
		const { svc, cache } = make({ 'SelectedBranch(user-b)': 147 }, { userId: 'user-a', selectedBranch: 3, userProfile: null });
		await svc.setCurrentUser({ Id: 'user-b', IDBranch: 3 } as any, false);
		expect(cache.app.userId).toBe('user-b');
		expect(cache.app.selectedBranch).toBe(147);
	});

	it('clears the session branch when the new user has no stored branch', async () => {
		const { svc, cache } = make({}, { userId: 'user-a', selectedBranch: 3, userProfile: null });
		await svc.setCurrentUser({ Id: 'user-b', IDBranch: 3 } as any, false);
		expect(cache.app.selectedBranch).toBeNull();
	});

	it('clears the session branch on logout', async () => {
		const { svc, cache } = make({}, { userId: 'user-a', selectedBranch: 3, userProfile: null });
		await svc.clearUserContext();
		expect(cache.app.selectedBranch).toBeNull();
	});
});
