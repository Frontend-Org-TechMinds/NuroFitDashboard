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
import type { Room } from 'src/types/room';

interface RoomFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  typeFilter: 'all' | Room['type'];
  onTypeFilterChange: (v: 'all' | Room['type']) => void;
}

export function RoomFilters({
  globalFilter,
  onGlobalFilterChange,
  typeFilter,
  onTypeFilterChange,
}: RoomFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-lg flex-nowrap">
        <Input
          placeholder={t('rooms.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={typeFilter}
          onValueChange={(v) => onTypeFilterChange(v as 'all' | Room['type'])}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder={t('rooms.list.filterByType')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('rooms.list.filterAll')}</SelectItem>
            <SelectItem value="accommodation">{t('rooms.list.typeAccommodation')}</SelectItem>
            <SelectItem value="session">{t('rooms.list.typeSession')}</SelectItem>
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
