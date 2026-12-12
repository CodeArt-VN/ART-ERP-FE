import { WebPlugin } from '@capacitor/core';
import type { NDEFWriteOptions, NfcStatus, PayloadType, StartScanOptions } from './definitions.js';
export declare class NFCWeb extends WebPlugin {
    isSupported(): Promise<{
        supported: boolean;
    }>;
    startScan(_options?: StartScanOptions): Promise<void>;
    cancelScan(): Promise<void>;
    writeNDEF<T extends PayloadType = number[]>(_options: NDEFWriteOptions<T>): Promise<never>;
    cancelWriteAndroid(): Promise<void>;
    getStatus(): Promise<{
        status: NfcStatus;
    }>;
}
