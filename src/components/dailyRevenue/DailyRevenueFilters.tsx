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
import type { DailyRevenueEntry } from 'src/types/dailyRevenue';

interface DailyRevenueFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  typeFilter: 'all' | DailyRevenueEntry['type'];
  onTypeFilterChange: (v: 'all' | DailyRevenueEntry['type']) => void;
}

export function DailyRevenueFilters({
  globalFilter,
  onGlobalFilterChange,
  typeFilter,
  onTypeFilterChange,
}: DailyRevenueFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-nowrap">
        <Input
          placeholder={t('dailyRevenue.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={typeFilter}
          onValueChange={(v) => onTypeFilterChange(v as 'all' | DailyRevenueEntry['type'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('dailyRevenue.list.filterByType')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('dailyRevenue.list.filterAll')}</SelectItem>
            <SelectItem value="income">{t('dailyRevenue.list.typeIncome')}</SelectItem>
            <SelectItem value="withdrawal">{t('dailyRevenue.list.typeWithdrawal')}</SelectItem>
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
