'use client';

import type { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

interface AppShellProps {
  children: ReactNode;
  onSearch?: (query: string) => void;
  searchValue?: string;
  showSearch?: boolean;
}

/**
 * Shared layout shell used by every page under the app: fixed sidebar on
 * desktop, sticky header, scrollable main content area. Pages compose
 * this rather than each re-implementing the frame.
 */
export function AppShell({
  children,
  onSearch,
  searchValue,
  showSearch,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onSearch={onSearch}
          searchValue={searchValue}
          showSearch={showSearch}
        />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
