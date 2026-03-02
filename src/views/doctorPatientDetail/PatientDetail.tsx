import { useContext, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { PatientsProvider, PatientsContext } from 'src/context/patientContext';
import { DoctorReportsProvider, DoctorReportsContext } from 'src/context/doctorReportsContext';
import { DiagnosisReportForm, type DiagnosisReportFormValues } from 'src/components/doctor/DiagnosisReportForm';
import { useToast } from 'src/hooks/use-toast';
import type { Patient } from 'src/types/patient';
import type { SessionType } from 'src/types/doctorReport';

function PatientDetailInner() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const patientsCtx = useContext(PatientsContext);
  const reportsCtx = useContext(DoctorReportsContext);
  const [isSaving, setIsSaving] = useState(false);

  if (!patientsCtx || !reportsCtx) throw new Error('PatientDetailInner must be used within Providers');
  const { patients } = patientsCtx;
  const { reports, addReport } = reportsCtx;

  const patient = useMemo(() => patients.find((p) => p.id === id), [patients, id]);
  const patientReports = useMemo(
    () => reports.filter((r) => r.patientId === id),
    [reports, id]
  );

  const handleSubmitReport = async (data: DiagnosisReportFormValues) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await addReport({
        patientId: id,
        reportType: 'initial',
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
    { title: t('doctor.dailyCases.title'), to: '/doctor/daily-cases' },
    { title: t('doctor.patientDetail.title') },
  ];

  if (!patient) {
    return (
      <>
        <BreadcrumbComp title={t('doctor.patientDetail.title')} items={BCrumb} />
        <TitleCard title={t('doctor.patientDetail.title')}>
          <p className="text-bodytext">{t('patients.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/doctor/daily-cases">{t('doctor.dailyCases.title')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('doctor.patientDetail.title')} items={BCrumb} />
      <div className="space-y-6">
        <TitleCard title={t('doctor.patientDetail.fullData')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div><span className="text-bodytext">{t('patients.table.name')}:</span> {patient.name}</div>
            <div><span className="text-bodytext">{t('patients.table.type')}:</span> {patient.type === 'external' ? t('patients.list.typeExternal') : t('patients.list.typeInternal')}</div>
            <div><span className="text-bodytext">{t('patients.table.age')}:</span> {patient.age}</div>
            <div><span className="text-bodytext">{t('patients.table.phone')}:</span> {patient.phone}</div>
            <div><span className="text-bodytext">{t('patients.table.balance')}:</span> {patient.balance}</div>
            <div><span className="text-bodytext">{t('patients.table.status')}:</span> {patient.status === 'in_treatment' ? t('patients.list.statusInTreatment') : t('patients.list.statusCompleted')}</div>
            {patient.referralSource && <div><span className="text-bodytext">Referral:</span> {patient.referralSource}</div>}
            {patient.firstAssessmentAt && <div><span className="text-bodytext">First assessment:</span> {format(new Date(patient.firstAssessmentAt), 'PPP p')}</div>}
            {patient.companionPhone && <div><span className="text-bodytext">Companion:</span> {patient.companionPhone}</div>}
          </div>
        </TitleCard>

        <TitleCard title={t('doctor.patientDetail.diagnosisAndReport')}>
          <DiagnosisReportForm
            reportType="initial"
            defaultNotify={true}
            isSaving={isSaving}
            onSubmit={handleSubmitReport}
          />
        </TitleCard>

        {patientReports.length > 0 && (
          <TitleCard title={t('doctor.patientDetail.treatingReports')}>
            <ul className="space-y-3">
              {patientReports.map((r) => (
                <li key={r.id} className="p-4 border rounded-md border-ld text-sm">
                  <p className="font-medium text-bodytext">
                    {r.reportType === 'initial' ? t('doctor.report.titleInitial') : t('doctor.report.titleReEval')} — {format(new Date(r.createdAt), 'PPP p')}
                  </p>
                  <p className="mt-1"><span className="text-bodytext">Diagnosis:</span> {r.diagnosis}</p>
                  <p className="mt-1"><span className="text-bodytext">Treatment:</span> {r.treatmentReport}</p>
                  {r.sessions.length > 0 && (
                    <p className="mt-1 text-bodytext">
                      Sessions: {r.sessions.map((s) => `${t(`doctor.sessionTypes.${s.type as SessionType}`)} × ${s.count} (${s.durationMinutes} min)`).join(', ')}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </TitleCard>
        )}
      </div>
    </>
  );
}

export default function PatientDetail() {
  return (
    <PatientsProvider>
      <DoctorReportsProvider>
        <PatientDetailInner />
      </DoctorReportsProvider>
    </PatientsProvider>
  );
}
