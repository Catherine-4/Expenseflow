import type { CategoryId } from '@/types/expense';
import { getCategory } from '@/constants/categories';
import { getCategoryIcon } from '@/lib/icon-map';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  categoryId: CategoryId;
  className?: string;
}

export function CategoryBadge({ categoryId, className }: CategoryBadgeProps) {
  const category = getCategory(categoryId);
  const Icon = getCategoryIcon(category.icon);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        category.bgClass,
        category.textClass,
        category.borderClass,
        className,
      )}
    >
      <Icon className="h-3 w-3" />
      {category.label}
    </span>
  );
}
