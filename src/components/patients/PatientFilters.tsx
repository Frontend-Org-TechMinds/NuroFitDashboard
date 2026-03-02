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
import type { Patient } from 'src/types/patient';

interface PatientFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  typeFilter: 'all' | Patient['type'];
  onTypeFilterChange: (v: 'all' | Patient['type']) => void;
  statusFilter: 'all' | Patient['status'];
  onStatusFilterChange: (v: 'all' | Patient['status']) => void;
}

export function PatientFilters({
  globalFilter,
  onGlobalFilterChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
}: PatientFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-nowrap">
        <Input
          placeholder={t('patients.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={typeFilter}
          onValueChange={(v) => onTypeFilterChange(v as 'all' | Patient['type'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('patients.list.filterByType')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('patients.list.filterAll')}</SelectItem>
            <SelectItem value="external">{t('patients.list.typeExternal')}</SelectItem>
            <SelectItem value="internal">{t('patients.list.typeInternal')}</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => onStatusFilterChange(v as 'all' | Patient['status'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('patients.list.filterByStatus')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('patients.list.filterAll')}</SelectItem>
            <SelectItem value="in_treatment">{t('patients.list.statusInTreatment')}</SelectItem>
            <SelectItem value="completed">{t('patients.list.statusCompleted')}</SelectItem>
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
