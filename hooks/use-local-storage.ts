'use client';

import { useCallback, useEffect, useState } from 'react';

/**
 * Generic hook wrapping a getter/setter pair backed by localStorage,
 * exposing React state semantics on top. This is intentionally thin —
 * domain hooks (useExpenses) own the actual read/write logic via the
 * service layer, but this hook is reused for simpler singleton values
 * like theme or auth flags that don't need the full service treatment.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        try {
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, JSON.stringify(next));
          }
        } catch {
          // Silently ignore quota / serialization errors for this
          // lightweight hook; domain services handle errors explicitly.
        }
        return next;
      });
    },
    [key],
  );

  useEffect(() => {
    function handleStorageEvent(event: StorageEvent) {
      if (event.key === key && event.newValue) {
        try {
          setStoredValue(JSON.parse(event.newValue) as T);
        } catch {
          // Ignore malformed external updates.
        }
      }
    }
    window.addEventListener('storage', handleStorageEvent);
    return () => window.removeEventListener('storage', handleStorageEvent);
  }, [key]);

  return [storedValue, setValue];
}
