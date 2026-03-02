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
import type { ReEvaluationAppointment } from 'src/types/reEvaluation';

interface ReEvaluationFiltersProps {
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  typeFilter: 'all' | ReEvaluationAppointment['patientType'];
  onTypeFilterChange: (v: 'all' | ReEvaluationAppointment['patientType']) => void;
  statusFilter: 'all' | ReEvaluationAppointment['status'];
  onStatusFilterChange: (v: 'all' | ReEvaluationAppointment['status']) => void;
}

export function ReEvaluationFilters({
  globalFilter,
  onGlobalFilterChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
}: ReEvaluationFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div className="flex items-center gap-2 w-full md:max-w-2xl flex-nowrap">
        <Input
          placeholder={t('reEvaluation.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={typeFilter}
          onValueChange={(v) => onTypeFilterChange(v as 'all' | ReEvaluationAppointment['patientType'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('reEvaluation.list.filterByType')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('reEvaluation.list.filterAll')}</SelectItem>
            <SelectItem value="external">{t('reEvaluation.list.typeExternal')}</SelectItem>
            <SelectItem value="internal">{t('reEvaluation.list.typeInternal')}</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => onStatusFilterChange(v as 'all' | ReEvaluationAppointment['status'])}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t('reEvaluation.list.filterByStatus')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('reEvaluation.list.filterAll')}</SelectItem>
            <SelectItem value="scheduled">{t('reEvaluation.list.statusScheduled')}</SelectItem>
            <SelectItem value="completed">{t('reEvaluation.list.statusCompleted')}</SelectItem>
            <SelectItem value="cancelled">{t('reEvaluation.list.statusCancelled')}</SelectItem>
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
