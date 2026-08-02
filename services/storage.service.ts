import type { StorageEnvelope, StorageResult } from '@/types/storage';

/**
 * Generic, strongly-typed localStorage wrapper.
 *
 * Every value is persisted inside a versioned envelope: { version, data }.
 * This allows the app to evolve the shape of persisted data over time
 * (e.g. adding a field to Expense) without breaking existing users' data —
 * `migrate` is called whenever the stored version is older than the
 * current version, giving each service a single place to transform data.
 *
 * All operations return a `StorageResult<T>` instead of throwing, so
 * callers (hooks, components) can handle failure explicitly rather than
 * wrapping every call in try/catch.
 */
export class LocalStorageService<T> {
  private readonly key: string;
  private readonly version: number;
  private readonly migrate?: (data: unknown, fromVersion: number) => T;

  constructor(options: {
    key: string;
    version: number;
    migrate?: (data: unknown, fromVersion: number) => T;
  }) {
    this.key = options.key;
    this.version = options.version;
    this.migrate = options.migrate;
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && !!window.localStorage;
  }

  read(fallback: T): StorageResult<T> {
    if (!this.isBrowser()) {
      return { success: true, data: fallback };
    }

    try {
      const raw = window.localStorage.getItem(this.key);
      if (!raw) {
        return { success: true, data: fallback };
      }

      const parsed = JSON.parse(raw) as StorageEnvelope<unknown>;

      if (typeof parsed !== 'object' || parsed === null || !('data' in parsed)) {
        return { success: true, data: fallback };
      }

      if (parsed.version !== this.version) {
        if (this.migrate) {
          const migrated = this.migrate(parsed.data, parsed.version);
          this.write(migrated);
          return { success: true, data: migrated };
        }
        return { success: true, data: fallback };
      }

      return { success: true, data: parsed.data as T };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? `Failed to read "${this.key}": ${error.message}`
            : `Failed to read "${this.key}": unknown error`,
      };
    }
  }

  write(data: T): StorageResult<T> {
    if (!this.isBrowser()) {
      return { success: true, data };
    }

    try {
      const envelope: StorageEnvelope<T> = {
        version: this.version,
        data,
      };
      window.localStorage.setItem(this.key, JSON.stringify(envelope));
      return { success: true, data };
    } catch (error) {
      const isQuotaError =
        error instanceof DOMException &&
        (error.name === 'QuotaExceededError' ||
          error.name === 'NS_ERROR_DOM_QUOTA_REACHED');

      return {
        success: false,
        error: isQuotaError
          ? 'Browser storage is full. Please export and clear old expenses.'
          : error instanceof Error
            ? `Failed to save "${this.key}": ${error.message}`
            : `Failed to save "${this.key}": unknown error`,
      };
    }
  }

  clear(): StorageResult<null> {
    if (!this.isBrowser()) {
      return { success: true, data: null };
    }
    try {
      window.localStorage.removeItem(this.key);
      return { success: true, data: null };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : `Failed to clear "${this.key}"`,
      };
    }
  }
}
