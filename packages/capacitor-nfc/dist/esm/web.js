import { WebPlugin } from '@capacitor/core';
export class NFCWeb extends WebPlugin {
    async isSupported() {
        return { supported: typeof window !== 'undefined' && 'NDEFReader' in window };
    }
    async startScan(_options) {
        throw this.unimplemented('Web NFC scan is not implemented in the Capacitor bridge; use the browser NDEFReader path in the app.');
    }
    async cancelScan() {
        /* no-op on web */
    }
    async writeNDEF(_options) {
        throw this.unimplemented('Web NFC write is not implemented in the Capacitor bridge.');
    }
    async cancelWriteAndroid() {
        /* no-op on web */
    }
    async getStatus() {
        const supported = typeof window !== 'undefined' && 'NDEFReader' in window;
        return { status: supported ? 'ENABLED' : 'NOT_SUPPORTED' };
    }
}
