import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { ReEvaluationProvider, ReEvaluationContext } from 'src/context/reEvaluationContext';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';
import type { ReEvaluationAppointment } from 'src/types/reEvaluation';
import { format, parseISO } from 'date-fns';

function ReEvaluationListInner() {
  const { t } = useTranslation();
  const ctx = useContext(ReEvaluationContext);
  if (!ctx) throw new Error('ReEvaluationListInner must be used within ReEvaluationProvider');
  const { reEvaluations, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');

  const { data: patientsData } = useSWR<{ status: number; msg: string; data: { id: string; name: string }[] }>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const patients = patientsData?.data ?? mockPatientsRes.data;
  const getPatientName = (patientId: string) => patients.find((p) => p.id === patientId)?.name ?? patientId;

  const scheduled = reEvaluations.filter((a) => a.status === 'scheduled');
  const filtered = globalFilter
    ? scheduled.filter((a) =>
        getPatientName(a.patientId).toLowerCase().includes(globalFilter.toLowerCase())
      )
    : scheduled;

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('sidebar.doctor') },
    { title: t('doctor.reEvaluation.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('doctor.reEvaluation.title')} items={BCrumb} />
      <TitleCard title={t('doctor.reEvaluation.title')}>
        <div className="flex flex-col gap-4">
          <p className="text-bodytext text-sm">{t('doctor.reEvaluation.subtitle')}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Input
              placeholder={t('reEvaluation.list.searchPlaceholder')}
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="max-w-xs h-9"
            />
          </div>
          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {t('common.table.loading')}
            </div>
          )}
          {loading ? (
            <div className="py-8 text-center text-bodytext">{t('common.table.loading')}</div>
          ) : filtered.length === 0 ? (
            <p className="text-bodytext py-6">{t('common.table.noData')}</p>
          ) : (
            <div className="border rounded-md border-ld overflow-hidden">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-ld bg-muted/30">
                    <th className="text-left font-semibold px-4 py-3">{t('reEvaluation.table.patient')}</th>
                    <th className="text-left font-semibold px-4 py-3">{t('reEvaluation.table.reEvaluationAt')}</th>
                    <th className="text-left font-semibold px-4 py-3">{t('reEvaluation.table.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border dark:divide-darkborder">
                  {filtered.map((a: ReEvaluationAppointment) => (
                    <tr key={a.id}>
                      <td className="py-2 px-4 font-medium">{getPatientName(a.patientId)}</td>
                      <td className="py-2 px-4">{format(parseISO(a.reEvaluationAt), 'PPP p')}</td>
                      <td className="py-2 px-4">
                        <Button asChild variant="outline" size="sm">
                          <Link to={`/doctor/re-evaluation/${a.id}/report`}>
                            <Icon icon="solar:document-text-line-duotone" className="mr-1" />
                            {t('doctor.reEvaluation.writeReport')}
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
