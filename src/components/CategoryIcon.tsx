import { Building2, Car, ShoppingBag, Briefcase, Wrench, LayoutGrid, type LucideProps } from 'lucide-react';
import type { IconName } from '../data/taxonomy';

const map = { Building2, Car, ShoppingBag, Briefcase, Wrench, LayoutGrid };

export function CategoryIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = map[name];
  return <Icon strokeWidth={1.6} aria-hidden="true" {...props} />;
}
