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
import type { Complaint } from 'src/types/complaint';

interface ComplaintFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  sourceFilter: 'all' | Complaint['source'];
  onSourceFilterChange: (v: 'all' | Complaint['source']) => void;
  statusFilter: 'all' | Complaint['status'];
  onStatusFilterChange: (v: 'all' | Complaint['status']) => void;
}

export function ComplaintFilters({
  globalFilter,
  onGlobalFilterChange,
  sourceFilter,
  onSourceFilterChange,
  statusFilter,
  onStatusFilterChange,
}: ComplaintFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-nowrap">
        <Input
          placeholder={t('complaints.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={sourceFilter}
          onValueChange={(v) => onSourceFilterChange(v as 'all' | Complaint['source'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('complaints.list.filterBySource')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('complaints.list.filterAll')}</SelectItem>
            <SelectItem value="patient">{t('complaints.list.sourcePatient')}</SelectItem>
            <SelectItem value="staff">{t('complaints.list.sourceStaff')}</SelectItem>
            <SelectItem value="doctor">{t('complaints.list.sourceDoctor')}</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => onStatusFilterChange(v as 'all' | Complaint['status'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('complaints.list.filterByStatus')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('complaints.list.filterAll')}</SelectItem>
            <SelectItem value="open">{t('complaints.list.statusOpen')}</SelectItem>
            <SelectItem value="in_progress">{t('complaints.list.statusInProgress')}</SelectItem>
            <SelectItem value="resolved">{t('complaints.list.statusResolved')}</SelectItem>
            <SelectItem value="closed">{t('complaints.list.statusClosed')}</SelectItem>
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
