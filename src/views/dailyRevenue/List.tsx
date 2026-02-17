import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { DailyRevenueProvider, DailyRevenueContext } from 'src/context/dailyRevenueContext';
import { DailyRevenueTable } from 'src/components/dailyRevenue/DailyRevenueTable';
import { DailyRevenueFilters } from 'src/components/dailyRevenue/DailyRevenueFilters';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';
import type { DailyRevenueEntry } from 'src/types/dailyRevenue';

function DailyRevenueListInner() {
  const { t } = useTranslation();
  const ctx = useContext(DailyRevenueContext);
  if (!ctx) throw new Error('DailyRevenueListInner must be used within DailyRevenueProvider');
  const { entries, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | DailyRevenueEntry['type']>('all');

  const { data: patientsData } = useSWR<typeof mockPatientsRes>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const patients = patientsData?.data ?? mockPatientsRes.data;

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('dailyRevenue.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('dailyRevenue.list.title')} items={BCrumb} />
      <TitleCard title={t('dailyRevenue.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <DailyRevenueFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
            />
            <Button asChild>
              <Link to="/reception/daily-revenue/create">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('dailyRevenue.list.addEntry')}
              </Link>
            </Button>
          </div>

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
              <DailyRevenueTable
                entries={entries}
                patients={patients}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function DailyRevenueList() {
  return (
    <DailyRevenueProvider>
      <DailyRevenueListInner />
    </DailyRevenueProvider>
  );
}
