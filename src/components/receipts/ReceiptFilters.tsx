import { useTranslation } from 'react-i18next';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';

interface ReceiptFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
}

export function ReceiptFilters({
  globalFilter,
  onGlobalFilterChange,
}: ReceiptFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-wrap">
        <Input
          placeholder={t('receipts.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        {globalFilter ? (
          <Button variant="outline" onClick={() => onGlobalFilterChange('')}>
            {t('common.actions.clear')}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
