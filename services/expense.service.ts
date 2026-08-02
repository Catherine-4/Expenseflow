import { LocalStorageService } from '@/services/storage.service';
import { STORAGE_KEYS, STORAGE_VERSION } from '@/constants/app';
import type { Expense, ExpenseInput, ExpenseUpdate } from '@/types/expense';
import type { StorageResult } from '@/types/storage';

/**
 * Domain-level service for Expense CRUD. This is the only module that
 * knows about the underlying storage envelope shape — hooks and
 * components talk to this service, never to LocalStorageService directly.
 */
class ExpenseService {
  private store = new LocalStorageService<Expense[]>({
    key: STORAGE_KEYS.EXPENSES,
    version: STORAGE_VERSION,
    migrate: (data) => (Array.isArray(data) ? (data as Expense[]) : []),
  });

  private generateId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    return `exp_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }

  getAll(): StorageResult<Expense[]> {
    return this.store.read([]);
  }

  create(input: ExpenseInput): StorageResult<Expense> {
    const existing = this.getAll();
    if (!existing.success) {
      return existing;
    }

    const now = new Date().toISOString();
    const newExpense: Expense = {
      ...input,
      id: this.generateId(),
      createdAt: now,
      updatedAt: now,
    };

    const updated = [newExpense, ...existing.data];
    const writeResult = this.store.write(updated);

    if (!writeResult.success) {
      return { success: false, error: writeResult.error };
    }

    return { success: true, data: newExpense };
  }

  update(id: string, patch: ExpenseUpdate): StorageResult<Expense> {
    const existing = this.getAll();
    if (!existing.success) {
      return existing;
    }

    const index = existing.data.findIndex((e) => e.id === id);
    if (index === -1) {
      return { success: false, error: `Expense with id "${id}" not found.` };
    }

    const current = existing.data[index]!;
    const updatedExpense: Expense = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    const updatedList = [...existing.data];
    updatedList[index] = updatedExpense;

    const writeResult = this.store.write(updatedList);
    if (!writeResult.success) {
      return { success: false, error: writeResult.error };
    }

    return { success: true, data: updatedExpense };
  }

  delete(id: string): StorageResult<Expense[]> {
    const existing = this.getAll();
    if (!existing.success) {
      return existing;
    }

    const updated = existing.data.filter((e) => e.id !== id);
    const writeResult = this.store.write(updated);

    if (!writeResult.success) {
      return { success: false, error: writeResult.error };
    }

    return { success: true, data: updated };
  }

  bulkReplace(expenses: Expense[]): StorageResult<Expense[]> {
    return this.store.write(expenses);
  }

  clearAll(): StorageResult<null> {
    return this.store.clear();
  }
}

export const expenseService = new ExpenseService();
