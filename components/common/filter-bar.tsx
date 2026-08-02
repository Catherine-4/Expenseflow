'use client';

import { ArrowDownAZ, ArrowUpAZ, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CATEGORY_LIST } from '@/constants/categories';
import type { ExpenseFilters, SortConfig, SortField } from '@/types/expense';

interface FilterBarProps {
  filters: ExpenseFilters;
  onFiltersChange: (filters: ExpenseFilters) => void;
  sort: SortConfig;
  onSortChange: (sort: SortConfig) => void;
  onReset: () => void;
}

const SORT_FIELDS: { value: SortField; label: string }[] = [
  { value: 'date', label: 'Date' },
  { value: 'amount', label: 'Amount' },
  { value: 'description', label: 'Description' },
  { value: 'category', label: 'Category' },
];

export function FilterBar({
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.categories.length > 0 ||
    !!filters.dateRange.start ||
    !!filters.dateRange.end ||
    filters.amountRange.min !== null ||
    filters.amountRange.max !== null;

  function toggleCategory(id: string) {
    const categories = filters.categories.includes(id as never)
      ? filters.categories.filter((c) => c !== id)
      : [...filters.categories, id as never];
    onFiltersChange({ ...filters, categories });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="mr-2 h-3.5 w-3.5" />
            Filters
            {filters.categories.length > 0 && (
              <span className="ml-1 rounded-full bg-primary-600 px-1.5 text-xs text-white">
                {filters.categories.length}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-72 p-4">
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block text-xs uppercase tracking-wide text-muted-foreground">
                Category
              </Label>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORY_LIST.map((cat) => {
                  const active = filters.categories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={
                        active
                          ? `rounded-full border px-2.5 py-1 text-xs font-medium ${cat.bgClass} ${cat.textClass} ${cat.borderClass} ring-2 ring-primary-500`
                          : `rounded-full border px-2.5 py-1 text-xs font-medium ${cat.bgClass} ${cat.textClass} ${cat.borderClass}`
                      }
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="date-start" className="mb-1 block text-xs">
                  From
                </Label>
                <Input
                  id="date-start"
                  type="date"
                  value={filters.dateRange.start ?? ''}
                  onChange={(e) =>
                    onFiltersChange({
                      ...filters,
                      dateRange: { ...filters.dateRange, start: e.target.value || null },
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="date-end" className="mb-1 block text-xs">
                  To
                </Label>
                <Input
                  id="date-end"
                  type="date"
                  value={filters.dateRange.end ?? ''}
                  onChange={(e) =>
                    onFiltersChange({
                      ...filters,
                      dateRange: { ...filters.dateRange, end: e.target.value || null },
                    })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="amount-min" className="mb-1 block text-xs">
                  Min amount
                </Label>
                <Input
                  id="amount-min"
                  type="number"
                  min={0}
                  value={filters.amountRange.min ?? ''}
                  onChange={(e) =>
                    onFiltersChange({
                      ...filters,
                      amountRange: {
                        ...filters.amountRange,
                        min: e.target.value ? Number(e.target.value) : null,
                      },
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="amount-max" className="mb-1 block text-xs">
                  Max amount
                </Label>
                <Input
                  id="amount-max"
                  type="number"
                  min={0}
                  value={filters.amountRange.max ?? ''}
                  onChange={(e) =>
                    onFiltersChange({
                      ...filters,
                      amountRange: {
                        ...filters.amountRange,
                        max: e.target.value ? Number(e.target.value) : null,
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <Select
        value={sort.field}
        onValueChange={(val) => onSortChange({ ...sort, field: val as SortField })}
      >
        <SelectTrigger className="h-9 w-[140px]" aria-label="Sort by">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          {SORT_FIELDS.map((f) => (
            <SelectItem key={f.value} value={f.value}>
              {f.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="icon"
        aria-label={sort.direction === 'asc' ? 'Sort ascending' : 'Sort descending'}
        onClick={() =>
          onSortChange({
            ...sort,
            direction: sort.direction === 'asc' ? 'desc' : 'asc',
          })
        }
      >
        {sort.direction === 'asc' ? (
          <ArrowUpAZ className="h-4 w-4" />
        ) : (
          <ArrowDownAZ className="h-4 w-4" />
        )}
      </Button>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onReset}>
          <X className="mr-1 h-3.5 w-3.5" />
          Clear
        </Button>
      )}
    </div>
  );
}
