// This file is required by karma.conf.js and loads recursively all the .spec and framework files

import 'zone.js/testing';
import { provideHttpClient } from '@angular/common/http';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import {
	AlertController,
	LoadingController,
	MenuController,
	ModalController,
	NavController,
	PopoverController,
	ToastController,
} from '@ionic/angular/lazy';
import { Storage } from '@ionic/storage-angular';
import { TranslateService } from '@ngx-translate/core';
import { of, Subject } from 'rxjs';

const mockStorage = {
	create: async () => mockStorage,
	get: async () => null,
	set: async () => undefined,
	remove: async () => undefined,
	clear: async () => undefined,
	keys: async () => [],
	length: async () => 0,
	forEach: async () => undefined,
};

const mockTranslate = {
	get: (key: any) => of(key),
	instant: (key: any) => key,
	stream: (key: any) => of(key),
	use: () => of('vi'),
	setDefaultLang: () => undefined,
	addLangs: () => undefined,
	getBrowserLang: () => 'vi',
	onLangChange: new Subject(),
	onTranslationChange: new Subject(),
	onDefaultLangChange: new Subject(),
	currentLang: 'vi',
};

const mockOverlayCtrl = {
	create: async () => ({
		present: async () => undefined,
		dismiss: async () => true,
		onDidDismiss: async () => ({ data: null, role: undefined }),
	}),
	dismiss: async () => true,
	getTop: async () => undefined,
};

const mockNavController = {
	navigateForward: async () => true,
	navigateBack: async () => true,
	navigateRoot: async () => true,
	pop: async () => true,
	back: () => undefined,
};

function hasProvider(providers: any[], token: any): boolean {
	return providers.some((p) => p === token || p?.provide === token);
}

function ensureProvider(providers: any[], token: any, useValue: any) {
	if (!hasProvider(providers, token)) {
		providers.push({ provide: token, useValue });
	}
}

// Shallow page specs rarely wire app-level deps; Angular 22 NullInjector fails hard without them.
const originalConfigureTestingModule = TestBed.configureTestingModule.bind(TestBed);
(TestBed as any).configureTestingModule = (moduleDef: { providers?: any[]; [key: string]: any } = {}) => {
	const providers = [...(moduleDef.providers || [])];
	ensureProvider(providers, Storage, mockStorage);
	ensureProvider(providers, TranslateService, mockTranslate);
	ensureProvider(providers, ModalController, mockOverlayCtrl);
	ensureProvider(providers, PopoverController, mockOverlayCtrl);
	ensureProvider(providers, AlertController, mockOverlayCtrl);
	ensureProvider(providers, LoadingController, mockOverlayCtrl);
	ensureProvider(providers, ToastController, mockOverlayCtrl);
	ensureProvider(providers, MenuController, {
		enable: () => undefined,
		open: async () => true,
		close: async () => true,
	});
	ensureProvider(providers, NavController, mockNavController);
	if (!providers.some((p) => typeof p === 'object' && p && 'ɵproviders' in (p as object))) {
		providers.push(provideHttpClient());
	}
	return originalConfigureTestingModule({ ...moduleDef, providers });
};

// First, initialize the Angular testing environment.
getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
