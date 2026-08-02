import {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Home,
  Zap,
  Clapperboard,
  GraduationCap,
  HeartPulse,
  Wallet,
  PiggyBank,
  TrendingUp,
  MoreHorizontal,
  type LucideIcon,
} from 'lucide-react';

/**
 * Maps the icon name stored on each Category to its lucide-react component.
 * Keeping this map isolated means constants/categories.ts stays a pure data
 * file and only this module needs to import the icon components directly.
 */
const ICON_MAP: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Home,
  Zap,
  Clapperboard,
  GraduationCap,
  HeartPulse,
  Wallet,
  PiggyBank,
  TrendingUp,
  MoreHorizontal,
};

export function getCategoryIcon(iconName: string): LucideIcon {
  return ICON_MAP[iconName] ?? MoreHorizontal;
}
