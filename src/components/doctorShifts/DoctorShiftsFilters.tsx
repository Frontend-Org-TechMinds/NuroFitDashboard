import { useTranslation } from 'react-i18next';
import { Input } from 'src/components/ui/input';

interface DoctorShiftsFiltersProps {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (v: string) => void;
  onDateToChange: (v: string) => void;
}

export function DoctorShiftsFilters({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}: DoctorShiftsFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2">
        <label className="text-sm text-bodytext whitespace-nowrap">
          {t('doctorShifts.list.dateFrom')}
        </label>
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
          className="w-[160px] h-9"
        />
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm text-bodytext whitespace-nowrap">
          {t('doctorShifts.list.dateTo')}
        </label>
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
          className="w-[160px] h-9"
        />
      </div>
    </div>
  );
}
