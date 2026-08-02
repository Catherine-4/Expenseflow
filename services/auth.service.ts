import { LocalStorageService } from '@/services/storage.service';
import { STORAGE_KEYS, STORAGE_VERSION } from '@/constants/app';
import type { LocalUser } from '@/types/auth';
import type { StorageResult } from '@/types/storage';

/**
 * Local-only "authentication". There is no backend and no real security
 * here — this exists purely to satisfy the bonus requirement of gating
 * the app behind a named profile, entirely on the client.
 */
class AuthService {
  private store = new LocalStorageService<LocalUser | null>({
    key: STORAGE_KEYS.AUTH,
    version: STORAGE_VERSION,
  });

  getCurrentUser(): StorageResult<LocalUser | null> {
    return this.store.read(null);
  }

  signIn(name: string, email: string): StorageResult<LocalUser> {
    const user: LocalUser = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      createdAt: new Date().toISOString(),
    };

    const result = this.store.write(user);
    if (!result.success) {
      return { success: false, error: result.error };
    }
    return { success: true, data: user };
  }

  signOut(): StorageResult<null> {
    return this.store.clear();
  }
}

export const authService = new AuthService();
