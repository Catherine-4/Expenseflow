'use client';

import { FileSpreadsheet, Info } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ExportButton } from '@/components/table/export-button';
import { EmptyState } from '@/components/common/empty-state';
import { useExpenses } from '@/hooks/use-expenses';
import { buildExportFilename } from '@/services/csv.service';
import { formatCurrency, formatDate } from '@/utils/format';

export default function ExportPage() {
  const { expenses } = useExpenses();
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <AppShell showSearch={false}>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            Export
          </h1>
          <p className="text-sm text-muted-foreground">
            Download all your expenses as a CSV file.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Export summary</CardTitle>
            <CardDescription>
              File name: <code className="font-mono">{buildExportFilename()}</code>
            </CardDescription>
          </CardHeader>
          <CardContent>
            {expenses.length === 0 ? (
              <EmptyState
                icon={FileSpreadsheet}
                title="Nothing to export yet"
                description="Add a few expenses first, then come back here to export them as CSV."
              />
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Transactions</p>
                    <p className="font-display text-xl font-semibold">
                      {expenses.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total amount</p>
                    <p className="font-display text-xl font-semibold">
                      {formatCurrency(total)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Date range</p>
                    <p className="font-display text-sm font-medium">
                      {formatDate(
                        expenses.reduce((min, e) => (e.date < min ? e.date : min), expenses[0]!.date),
                      )}
                      {' – '}
                      {formatDate(
                        expenses.reduce((max, e) => (e.date > max ? e.date : max), expenses[0]!.date),
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-lg border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <p>
                    The CSV includes Date, Category, Description, and Amount
                    columns for every expense currently stored in this
                    browser.
                  </p>
                </div>

                <ExportButton expenses={expenses} variant="default" />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
