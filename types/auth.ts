/**
 * Local-only authentication types.
 * This is a client-side convenience layer (no backend, no real security)
 * used purely to gate the app behind a named profile stored in
 * localStorage, satisfying the "Local Authentication" bonus requirement.
 */

export interface LocalUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthState {
  user: LocalUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
