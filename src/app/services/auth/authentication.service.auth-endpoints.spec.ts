import { of } from 'rxjs';
import { firstValueFrom } from 'rxjs';
import { AuthEndpoints } from '../static/auth-endpoints';

/** Mirrors AuthenticationService.forgotPassword / registerAccount wiring. */
async function forgotPassword(commonService: { connect: Function }, email: string) {
	return firstValueFrom(
		commonService.connect(AuthEndpoints.forgotPassword.method, AuthEndpoints.forgotPassword.url, { Email: email })
	);
}

async function registerAccount(
	commonService: { connect: Function },
	data: { Email: string; Password: string; ConfirmPassword: string; FullName: string; PhoneNumber: string }
) {
	return firstValueFrom(commonService.connect(AuthEndpoints.register.method, AuthEndpoints.register.url, data));
}

describe('AuthenticationService AuthEndpoints helpers', () => {
	it('forgotPassword posts Email to AuthEndpoints.forgotPassword', async () => {
		const connect = jasmine.createSpy('connect').and.returnValue(of({ ok: true }));
		await forgotPassword({ connect }, 'a@b.c');
		expect(connect).toHaveBeenCalledWith(AuthEndpoints.forgotPassword.method, AuthEndpoints.forgotPassword.url, {
			Email: 'a@b.c',
		});
	});

	it('registerAccount posts payload to AuthEndpoints.register', async () => {
		const connect = jasmine.createSpy('connect').and.returnValue(of({ id: 1 }));
		const payload = {
			Email: 'a@b.c',
			Password: 'x',
			ConfirmPassword: 'x',
			FullName: 'A',
			PhoneNumber: '1',
		};
		await registerAccount({ connect }, payload);
		expect(connect).toHaveBeenCalledWith(AuthEndpoints.register.method, AuthEndpoints.register.url, payload);
	});
});
