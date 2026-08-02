/**
 * Types describing the shape of persisted data and the result contract
 * returned by the storage service. Wrapping every operation in a Result
 * type keeps error handling explicit at every call site instead of relying
 * on try/catch scattered through the UI layer.
 */

export interface StorageEnvelope<T> {
  version: number;
  data: T;
}

export type StorageResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export interface StorageServiceOptions {
  key: string;
  version: number;
}
