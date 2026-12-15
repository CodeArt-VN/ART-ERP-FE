import { resolveWorkingBranch } from './working-branch';

describe('resolveWorkingBranch', () => {
	const branches = [
		{ Id: 1, disabled: true },
		{ Id: 3, disabled: true },
		{ Id: 146, disabled: true },
		{ Id: 147, disabled: false },
	];

	it('keeps the saved branch when this user may select it', () => {
		expect(resolveWorkingBranch(branches, 147, 147)).toBe(147);
	});

	it('drops a saved branch the user cannot select and uses the default', () => {
		expect(resolveWorkingBranch(branches, 3, 147)).toBe(147);
	});

	it('drops a saved branch that is not in this user list', () => {
		expect(resolveWorkingBranch(branches, 999, 147)).toBe(147);
	});

	it('skips a default branch the user cannot select and takes the first selectable node', () => {
		expect(resolveWorkingBranch(branches, 3, 3)).toBe(147);
	});

	it('returns null when nothing is selectable', () => {
		expect(
			resolveWorkingBranch(
				[
					{ Id: 1, disabled: true },
					{ Id: 3, disabled: true },
				],
				3,
				1
			)
		).toBeNull();
	});

	it('matches string and number ids', () => {
		expect(resolveWorkingBranch(branches, '147', 3)).toBe(147);
	});
});
