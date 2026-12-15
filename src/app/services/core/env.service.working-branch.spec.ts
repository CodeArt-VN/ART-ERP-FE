import { EnvService } from './env.service';

describe('EnvService.loadBranch working branch', () => {
	function makeEnv() {
		const proto = EnvService.prototype as any;
		const storage = { app: { selectedBranch: 3 } };
		const env: any = {
			storage,
			pv: { rawBranchList: [] },
			user: {
				Id: 'ngochai',
				IDBranch: 3,
				Branchs: [147],
				BranchList: [
					{ Id: 3, IDParent: 1, Name: 'TH', Type: 'Company' },
					{ Id: 147, IDParent: 3, Name: 'Phòng kinh doanh Đồng Nai', Type: 'Department' },
				],
			},
			branchList: [],
			jobTitleList: [],
			selectedBranchAndChildren: null,
			enablePermissionNode: proto.enablePermissionNode,
			getChildrenDepartmentID: proto.getChildrenDepartmentID,
			changeBranch: proto.changeBranch,
			setStorage() {},
			publishEvent() {},
		};
		Object.defineProperty(env, 'selectedBranch', {
			get() {
				return storage.app.selectedBranch;
			},
		});
		return env;
	}

	it('does not keep TH from the previous user when this user cannot select it', async () => {
		const env = makeEnv();
		await EnvService.prototype.loadBranch.call(env);
		expect(env.storage.app.selectedBranch).toBe(147);
	});
});
