'use client';

import { useState } from 'react';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { CategoryBadge } from '@/components/common/category-badge';
import { EmptyState } from '@/components/common/empty-state';
import { ConfirmationDialog } from '@/components/common/confirmation-dialog';
import { formatCurrency, formatDate } from '@/utils/format';
import { Receipt } from 'lucide-react';
import type { Expense } from '@/types/expense';

interface ExpenseTableProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  onAddExpense?: () => void;
}

export function ExpenseTable({
  expenses,
  onEdit,
  onDelete,
  onAddExpense,
}: ExpenseTableProps) {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  if (expenses.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="No expenses found"
        description="Try adjusting your search or filters, or add your first expense to get started."
        actionLabel={onAddExpense ? 'Add expense' : undefined}
        onAction={onAddExpense}
      />
    );
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="w-10" aria-label="Actions" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => (
            <TableRow key={expense.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatDate(expense.date)}
              </TableCell>
              <TableCell className="max-w-[220px] truncate font-medium">
                {expense.description}
              </TableCell>
              <TableCell>
                <CategoryBadge categoryId={expense.category} />
              </TableCell>
              <TableCell className="text-right font-mono font-medium tabular-nums">
                {formatCurrency(expense.amount)}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Actions for ${expense.description}`}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(expense)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setPendingDeleteId(expense.id)}
                      className="text-danger focus:text-danger"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ConfirmationDialog
        open={!!pendingDeleteId}
        onOpenChange={(open) => !open && setPendingDeleteId(null)}
        title="Delete this expense?"
        description="This action can be undone immediately via the toast notification, but will be permanent afterward."
        confirmLabel="Delete"
        onConfirm={() => {
          if (pendingDeleteId) onDelete(pendingDeleteId);
        }}
      />
    </>
  );
}
