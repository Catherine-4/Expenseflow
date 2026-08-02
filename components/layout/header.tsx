'use client';

import { LogOut, User as UserIcon } from 'lucide-react';
import { MobileDrawer } from '@/components/layout/mobile-drawer';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { SearchBar } from '@/components/common/search-bar';
import {
  Avatar,
  AvatarFallback,
} from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/context/auth-context';

interface HeaderProps {
  onSearch?: (query: string) => void;
  searchValue?: string;
  showSearch?: boolean;
}

export function Header({ onSearch, searchValue, showSearch = true }: HeaderProps) {
  const { user, signOut, isAuthenticated } = useAuth();

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <MobileDrawer />

      <div className="flex-1">
        {showSearch && (
          <SearchBar
            value={searchValue ?? ''}
            onChange={(value) => onSearch?.(value)}
            placeholder="Search expenses..."
          />
        )}
      </div>

      <ThemeToggle />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="User menu"
          >
            <Avatar>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            {isAuthenticated ? user?.name : 'Guest'}
          </DropdownMenuLabel>
          {isAuthenticated && user?.email && (
            <p className="px-2 pb-2 text-xs text-muted-foreground">
              {user.email}
            </p>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <UserIcon className="mr-2 h-4 w-4" />
            Profile settings
          </DropdownMenuItem>
          {isAuthenticated && (
            <DropdownMenuItem onClick={signOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
