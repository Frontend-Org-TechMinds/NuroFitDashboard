import { useTranslation } from 'react-i18next';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';

export type InventoryStatusFilter = 'all' | 'in_stock' | 'low_stock';

interface InventoryFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (v: string) => void;
  statusFilter: InventoryStatusFilter;
  onStatusFilterChange: (v: InventoryStatusFilter) => void;
  categories: string[];
}

export function InventoryFilters(props: InventoryFiltersProps) {
  const { t } = useTranslation();
  const {
    globalFilter,
    onGlobalFilterChange,
    categoryFilter,
    onCategoryFilterChange,
    statusFilter,
    onStatusFilterChange,
    categories,
  } = props;

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-wrap">
        <Input
          placeholder={t('inventory.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('inventory.list.filterByCategory')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('inventory.list.filterAll')}</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => onStatusFilterChange(v as InventoryStatusFilter)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('inventory.list.filterAll')}</SelectItem>
            <SelectItem value="in_stock">{t('inventory.list.statusInStock')}</SelectItem>
            <SelectItem value="low_stock">{t('inventory.list.statusLowStock')}</SelectItem>
          </SelectContent>
        </Select>
        {globalFilter && (
          <Button variant="outline" onClick={() => onGlobalFilterChange('')}>
            {t('common.actions.clear')}
          </Button>
        )}
      </div>
    </div>
  );
}
