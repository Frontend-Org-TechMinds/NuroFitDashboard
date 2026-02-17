import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ReEvaluationProvider, ReEvaluationContext } from 'src/context/reEvaluationContext';
import { ReEvaluationTable } from 'src/components/reEvaluation/ReEvaluationTable';
import { ReEvaluationFilters } from 'src/components/reEvaluation/ReEvaluationFilters';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';
import type { ReEvaluationAppointment } from 'src/types/reEvaluation';

function ReEvaluationListInner() {
  const { t } = useTranslation();
  const ctx = useContext(ReEvaluationContext);
  if (!ctx) throw new Error('ReEvaluationListInner must be used within ReEvaluationProvider');
  const { reEvaluations, loading, error, deleteReEvaluation } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | ReEvaluationAppointment['patientType']>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ReEvaluationAppointment['status']>('all');

  const { data: patientsData } = useSWR<{ status: number; msg: string; data: { id: string; name: string }[] }>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const patients = patientsData?.data ?? mockPatientsRes.data;

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('reEvaluation.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('reEvaluation.list.title')} items={BCrumb} />
      <TitleCard title={t('reEvaluation.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <ReEvaluationFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
            <Button asChild>
              <Link to="/reception/re-evaluation/create">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('reEvaluation.list.addAppointment')}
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
              <ReEvaluationTable
                appointments={reEvaluations}
                patients={patients}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onDelete={deleteReEvaluation}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function ReEvaluationList() {
  return (
    <ReEvaluationProvider>
      <ReEvaluationListInner />
    </ReEvaluationProvider>
  );
}
