import type { PluginListenerHandle } from '@capacitor/core';
export type PayloadType = string | number[] | Uint8Array;
/**
 * NFC status values.
 * - "ENABLED" means NFC is available and enabled on the device.
 * - "DISABLED" means NFC is available but currently disabled (android only).
 * - "NOT_SUPPORTED" means NFC is not available on this device.
 */
export type NfcStatus = 'ENABLED' | 'DISABLED' | 'NOT_SUPPORTED';
export interface StartScanOptions {
    /**
     * Select the native reader strategy.
     * - `auto` (default): attempt advanced tag session first, downgrade automatically on entitlement failures.
     * - `full`: force the advanced tag session (resets any cached fallback state).
     * - `compat`: force the compatibility tag session (ISO14443-only, avoids advanced entitlements).
     * - `ndef`: skip tag session entirely and use the legacy NDEF reader.
     */
    mode?: 'auto' | 'full' | 'compat' | 'ndef';
    /**
     * Backwards-compatible hints for older app code. When true, they map to `mode` selections above.
     */
    forceFull?: boolean;
    forceCompat?: boolean;
    forceNDEF?: boolean;
}
export interface NFCPluginBasic {
    isSupported(): Promise<{
        supported: boolean;
    }>;
    startScan(options?: StartScanOptions): Promise<void>;
    cancelScan(): Promise<void>;
    /**
     * Native may resolve with write metadata (iOS keeps the call open until the sheet finishes).
     * Android usually resolves immediately and emits `nfcWriteSuccess` instead.
     */
    writeNDEF<T extends PayloadType = number[]>(options: NDEFWriteOptions<T>): Promise<NFCWriteResult | void>;
    cancelWriteAndroid(): Promise<void>;
    addListener(eventName: 'nfcTag', listenerFunc: (data: NDEFMessages) => void): Promise<PluginListenerHandle> & PluginListenerHandle;
    addListener(eventName: 'nfcWriteSuccess', listenerFunc: (data: NFCWriteResult) => void): Promise<PluginListenerHandle> & PluginListenerHandle;
    addListener(eventName: 'nfcError', listenerFunc: (error: NFCError) => void): Promise<PluginListenerHandle> & PluginListenerHandle;
    removeAllListeners(eventName: 'nfcTag' | 'nfcError'): Promise<void>;
    getStatus(): Promise<{
        status: NfcStatus;
    }>;
}
export interface NDEFMessages<T extends PayloadType = string> {
    messages: NDEFMessage<T>[];
    tagInfo?: TagInfo;
}
export interface NDEFMessage<T extends PayloadType = string> {
    records: NDEFRecord<T>[];
}
export interface TagInfo {
    uid?: string;
    techTypes?: string[];
    maxSize?: number;
    isWritable?: boolean;
    type?: string;
    fallback?: boolean;
    fallbackMode?: 'compat' | 'ndef';
    reason?: string;
}
export interface NDEFRecord<T extends PayloadType = string> {
    type: string;
    payload: T;
}
export interface NFCError {
    error: string;
}
export interface NFCWriteResult {
    success?: boolean;
    tagInfo?: TagInfo;
}
export interface NDEFWriteOptions<T extends PayloadType = Uint8Array> {
    records: NDEFRecord<T>[];
    /**
     * When true, bypasses automatic Well Known Type formatting (Text 'T' and URI 'U' prefixes).
     * All payloads are written as raw bytes without additional framing.
     */
    rawMode?: boolean;
}
export type NDEFMessagesTransformable = {
    base64: () => NDEFMessages;
    uint8Array: () => NDEFMessages<Uint8Array>;
    string: () => NDEFMessages;
    numberArray: () => NDEFMessages<number[]>;
};
export type TagResultListenerFunc = (data: NDEFMessagesTransformable) => void;
export interface NFCPlugin extends Omit<NFCPluginBasic, 'writeNDEF' | 'addListener'> {
    writeNDEF: <T extends PayloadType = Uint8Array>(record?: NDEFWriteOptions<T>) => Promise<NFCWriteResult | void>;
    wrapperListeners: TagResultListenerFunc[];
    onRead: (listenerFunc: TagResultListenerFunc) => () => void;
    onWrite: (listenerFunc: (data?: NFCWriteResult) => void) => () => void;
    onError: (listenerFunc: (error: NFCError) => void) => () => void;
}
