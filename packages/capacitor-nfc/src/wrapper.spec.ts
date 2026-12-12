import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { TagResultListenerFunc } from './definitions.ts';

/**
 * Mirrors the onRead subscribe/unsubscribe behavior of the TS wrapper
 * without importing Capacitor-native registerPlugin side effects.
 */
function createReadListenerBag() {
	let wrapperListeners: TagResultListenerFunc[] = [];
	return {
		get listeners() {
			return wrapperListeners;
		},
		onRead(func: TagResultListenerFunc) {
			wrapperListeners.push(func);
			return () => {
				wrapperListeners = wrapperListeners.filter((l) => l !== func);
			};
		},
		dispatch(data: Parameters<TagResultListenerFunc>[0]) {
			for (const listener of wrapperListeners) {
				listener(data);
			}
		},
		clear() {
			wrapperListeners = [];
		},
	};
}

describe('NFC TS wrapper listener bag', () => {
	it('onRead registers and unsubscribe removes only that listener', () => {
		const bag = createReadListenerBag();
		const seen: string[] = [];
		const a = bag.onRead(() => {
			seen.push('a');
		});
		const b = bag.onRead(() => {
			seen.push('b');
		});

		bag.dispatch({
			base64: () => ({ messages: [] }),
			string: () => ({ messages: [] }),
			uint8Array: () => ({ messages: [] }),
			numberArray: () => ({ messages: [] }),
		});
		assert.deepEqual(seen, ['a', 'b']);

		a();
		seen.length = 0;
		bag.dispatch({
			base64: () => ({ messages: [] }),
			string: () => ({ messages: [] }),
			uint8Array: () => ({ messages: [] }),
			numberArray: () => ({ messages: [] }),
		});
		assert.deepEqual(seen, ['b']);

		b();
		assert.equal(bag.listeners.length, 0);
	});

	it('clear removes all listeners', () => {
		const bag = createReadListenerBag();
		bag.onRead(() => undefined);
		bag.onRead(() => undefined);
		assert.equal(bag.listeners.length, 2);
		bag.clear();
		assert.equal(bag.listeners.length, 0);
	});
});
