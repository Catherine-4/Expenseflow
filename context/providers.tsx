'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from '@/context/theme-provider';
import { AuthProvider } from '@/context/auth-context';
import { ExpenseProvider } from '@/context/expense-context';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';

/**
 * Single composition root for every context provider in the app. Keeping
 * this in one place means the root layout stays declarative and any new
 * provider only needs to be added here, not threaded through every page.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AuthProvider>
        <ExpenseProvider>
          <TooltipProvider delayDuration={200}>
            {children}
            <Toaster />
          </TooltipProvider>
        </ExpenseProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
