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
import type { CustodyEntry } from 'src/types/custody';

interface CustodyFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  typeFilter: 'all' | CustodyEntry['type'];
  onTypeFilterChange: (v: 'all' | CustodyEntry['type']) => void;
}

export function CustodyFilters({
  globalFilter,
  onGlobalFilterChange,
  typeFilter,
  onTypeFilterChange,
}: CustodyFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-nowrap">
        <Input
          placeholder={t('custody.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={typeFilter}
          onValueChange={(v) => onTypeFilterChange(v as 'all' | CustodyEntry['type'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('custody.list.filterByType')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('custody.list.filterAll')}</SelectItem>
            <SelectItem value="deposit">{t('custody.list.typeDeposit')}</SelectItem>
            <SelectItem value="withdrawal">{t('custody.list.typeWithdrawal')}</SelectItem>
          </SelectContent>
        </Select>
        {globalFilter ? (
          <Button variant="outline" onClick={() => onGlobalFilterChange('')}>
            {t('common.actions.clear')}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
