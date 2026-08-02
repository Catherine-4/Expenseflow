'use client';

import { Download } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { downloadExpensesAsCsv } from '@/services/csv.service';
import type { Expense } from '@/types/expense';

interface ExportButtonProps {
  expenses: Expense[];
  variant?: 'default' | 'outline' | 'secondary';
}

export function ExportButton({ expenses, variant = 'outline' }: ExportButtonProps) {
  function handleExport() {
    if (expenses.length === 0) {
      toast.error('There are no expenses to export.');
      return;
    }
    downloadExpensesAsCsv(expenses);
    toast.success(`Exported ${expenses.length} expenses to CSV.`);
  }

  return (
    <Button variant={variant} onClick={handleExport}>
      <Download className="mr-2 h-4 w-4" />
      Export CSV
    </Button>
  );
}
