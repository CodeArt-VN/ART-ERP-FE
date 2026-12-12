import { WebPlugin } from '@capacitor/core';
import type { NDEFWriteOptions, NfcStatus, PayloadType, StartScanOptions } from './definitions.js';

export class NFCWeb extends WebPlugin {
	async isSupported(): Promise<{ supported: boolean }> {
		return { supported: typeof window !== 'undefined' && 'NDEFReader' in window };
	}

	async startScan(_options?: StartScanOptions): Promise<void> {
		throw this.unimplemented('Web NFC scan is not implemented in the Capacitor bridge; use the browser NDEFReader path in the app.');
	}

	async cancelScan(): Promise<void> {
		/* no-op on web */
	}

	async writeNDEF<T extends PayloadType = number[]>(_options: NDEFWriteOptions<T>): Promise<never> {
		throw this.unimplemented('Web NFC write is not implemented in the Capacitor bridge.');
	}

	async cancelWriteAndroid(): Promise<void> {
		/* no-op on web */
	}

	async getStatus(): Promise<{ status: NfcStatus }> {
		const supported = typeof window !== 'undefined' && 'NDEFReader' in window;
		return { status: supported ? 'ENABLED' : 'NOT_SUPPORTED' };
	}
}
