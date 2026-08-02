'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { toast } from 'sonner';
import { authService } from '@/services/auth.service';
import type { AuthState, LocalUser } from '@/types/auth';

interface AuthContextValue extends AuthState {
  signIn: (name: string, email: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Local-only auth provider. Gates the app behind a lightweight named
 * profile stored in localStorage — there is no server, no password, and
 * no real security boundary. This satisfies the "Local Authentication"
 * bonus feature while being transparent about its limits.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const result = authService.getCurrentUser();
    if (result.success) {
      setUser(result.data);
    }
    setIsLoading(false);
  }, []);

  const signIn = useCallback((name: string, email: string) => {
    const result = authService.signIn(name, email);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    setUser(result.data);
    toast.success(`Welcome, ${result.data.name.split(' ')[0]}!`);
  }, []);

  const signOut = useCallback(() => {
    authService.signOut();
    setUser(null);
    toast('Signed out.');
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      signIn,
      signOut,
    }),
    [user, isLoading, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
