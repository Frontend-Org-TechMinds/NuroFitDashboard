import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { DoctorShiftsProvider, DoctorShiftsContext } from 'src/context/doctorShiftsContext';
import { DoctorShiftsTable } from 'src/components/doctorShifts/DoctorShiftsTable';
import { DoctorShiftsFilters } from 'src/components/doctorShifts/DoctorShiftsFilters';

function DoctorShiftsListInner() {
  const { t } = useTranslation();
  const ctx = useContext(DoctorShiftsContext);
  if (!ctx) throw new Error('DoctorShiftsListInner must be used within DoctorShiftsProvider');
  const { doctors, shifts, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('doctorShifts.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('doctorShifts.list.title')} items={BCrumb} />
      <TitleCard title={t('doctorShifts.list.title')}>
        <div className="flex flex-col gap-4">
          <p className="text-bodytext text-sm">{t('doctorShifts.list.subtitle')}</p>
          <DoctorShiftsFilters
            dateFrom={dateFrom}
            dateTo={dateTo}
            onDateFromChange={setDateFrom}
            onDateToChange={setDateTo}
          />

          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {t('common.table.loading')}
            </div>
          )}

          <div className="text-bodytext border rounded-md border-ld overflow-hidden">
            {loading ? (
              <div className="py-8 text-center text-bodytext">
                {t('common.table.loading')}
              </div>
            ) : (
              <DoctorShiftsTable
                shifts={shifts}
                doctors={doctors}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                dateFrom={dateFrom || undefined}
                dateTo={dateTo || undefined}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function DoctorShiftsList() {
  return (
    <DoctorShiftsProvider>
      <DoctorShiftsListInner />
    </DoctorShiftsProvider>
  );
}
