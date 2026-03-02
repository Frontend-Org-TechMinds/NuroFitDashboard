import { useContext, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ReEvaluationProvider, ReEvaluationContext } from 'src/context/reEvaluationContext';
import { DoctorReportsProvider, DoctorReportsContext } from 'src/context/doctorReportsContext';
import { DiagnosisReportForm, type DiagnosisReportFormValues } from 'src/components/doctor/DiagnosisReportForm';
import { useToast } from 'src/hooks/use-toast';
import useSWR from 'swr';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';

function ReEvaluationReportInner() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const reEvalCtx = useContext(ReEvaluationContext);
  const reportsCtx = useContext(DoctorReportsContext);
  const [isSaving, setIsSaving] = useState(false);

  const { data: patientsData } = useSWR<{ status: number; msg: string; data: { id: string; name: string }[] }>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const patients = patientsData?.data ?? mockPatientsRes.data;

  if (!reEvalCtx || !reportsCtx) throw new Error('ReEvaluationReportInner must be used within Providers');
  const { reEvaluations } = reEvalCtx;
  const { reports, addReport } = reportsCtx;

  const appointment = useMemo(() => reEvaluations.find((a) => a.id === id), [reEvaluations, id]);
  const patientName = appointment ? patients.find((p) => p.id === appointment.patientId)?.name : '';
  const alreadyReported = useMemo(
    () => reports.some((r) => r.reEvaluationId === id),
    [reports, id]
  );

  const handleSubmit = async (data: DiagnosisReportFormValues) => {
    if (!id || !appointment) return;
    setIsSaving(true);
    try {
      await addReport({
        patientId: appointment.patientId,
        reportType: 're_evaluation',
        reEvaluationId: id,
        diagnosis: data.diagnosis,
        treatmentReport: data.treatmentReport,
        sessions: data.sessions,
        notifyScheduleCoordinator: data.notifyScheduleCoordinator,
      });
      if (data.notifyScheduleCoordinator) {
        toast({ title: t('doctor.report.notifiedToast') });
      }
    } finally {
      setIsSaving(false);
    }
  };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('sidebar.doctor') },
    { title: t('doctor.reEvaluation.title'), to: '/doctor/re-evaluation' },
    { title: t('doctor.report.titleReEval') },
  ];

  if (!appointment) {
    return (
      <>
        <BreadcrumbComp title={t('doctor.report.titleReEval')} items={BCrumb} />
        <TitleCard title={t('doctor.report.titleReEval')}>
          <p className="text-bodytext">{t('reEvaluation.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/doctor/re-evaluation">{t('doctor.reEvaluation.title')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('doctor.report.titleReEval')} items={BCrumb} />
      <TitleCard title={t('doctor.report.titleReEval')}>
        {alreadyReported ? (
          <>
            <p className="text-bodytext">{t('doctor.reEvaluation.reportAlreadySubmitted')}</p>
            <Button asChild className="mt-4">
              <Link to="/doctor/re-evaluation">{t('doctor.reEvaluation.title')}</Link>
            </Button>
          </>
        ) : (
          <>
            <p className="text-bodytext text-sm mb-4">
              {t('reEvaluation.table.patient')}: <strong>{patientName}</strong>
            </p>
            <DiagnosisReportForm
              reportType="re_evaluation"
              defaultNotify={true}
              isSaving={isSaving}
              onSubmit={handleSubmit}
            />
          </>
        )}
      </TitleCard>
    </>
  );
}

export default function ReEvaluationReport() {
  return (
    <ReEvaluationProvider>
      <DoctorReportsProvider>
        <ReEvaluationReportInner />
      </DoctorReportsProvider>
    </ReEvaluationProvider>
  );
}
