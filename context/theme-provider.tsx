'use client';

import * as React from 'react';
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes';

/**
 * Wraps next-themes' provider so it can be composed with the app's other
 * context providers in a single ProvidersTree component. Supports system
 * preference detection and persists the user's explicit choice.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
