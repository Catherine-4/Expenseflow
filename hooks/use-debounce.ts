'use client';

import { useEffect, useState } from 'react';

/**
 * Debounces a rapidly-changing value. Used by the search bar to avoid
 * re-filtering the full expense list on every keystroke while still
 * feeling instant (default 150ms is imperceptible to the user but
 * meaningfully reduces re-renders on large expense lists).
 */
export function useDebounce<T>(value: T, delayMs = 150): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timeout);
  }, [value, delayMs]);

  return debounced;
}
