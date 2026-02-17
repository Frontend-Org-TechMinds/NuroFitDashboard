import { useState, useContext, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ReEvaluationProvider, ReEvaluationContext } from 'src/context/reEvaluationContext';
import {
  ReEvaluationForm,
  reEvaluationToFormValues,
  type ReEvaluationFormValues,
} from 'src/components/reEvaluation/ReEvaluationForm';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';

function EditReEvaluationInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(ReEvaluationContext);
  if (!ctx) throw new Error('EditReEvaluationInner must be used within ReEvaluationProvider');
  const { reEvaluations, updateReEvaluation } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const { data: patientsData } = useSWR<typeof mockPatientsRes>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const patients = patientsData?.data ?? mockPatientsRes.data;

  const appointment = useMemo(
    () => reEvaluations.find((r) => r.id === id),
    [reEvaluations, id]
  );
  const defaultValues: ReEvaluationFormValues = appointment
    ? reEvaluationToFormValues(appointment)
    : {
        patientId: '',
        patientType: 'external',
        reEvaluationAt: '',
        status: 'scheduled',
        notes: '',
      };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('reEvaluation.list.title'), to: '/reception/re-evaluation' },
    { title: t('reEvaluation.edit.title') },
  ];

  const handleSubmit = async (data: ReEvaluationFormValues) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await updateReEvaluation(id, {
        patientId: data.patientId,
        patientType: data.patientType,
        reEvaluationAt: data.reEvaluationAt,
        status: data.status,
        notes: data.notes || undefined,
      });
      navigate('/reception/re-evaluation');
    } finally {
      setIsSaving(false);
    }
  };

  if (!appointment) {
    return (
      <>
        <BreadcrumbComp title={t('reEvaluation.edit.title')} items={BCrumb} />
        <TitleCard title={t('reEvaluation.edit.title')}>
          <p className="text-bodytext">{t('reEvaluation.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/reception/re-evaluation">{t('reEvaluation.edit.backToList')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('reEvaluation.edit.title')} items={BCrumb} />
      <TitleCard title={t('reEvaluation.edit.title')}>
        <ReEvaluationForm
          defaultValues={defaultValues}
          patients={patients}
          isEdit
          isSaving={isSaving}
          onCancel={() => navigate('/reception/re-evaluation')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function EditReEvaluation() {
  return (
    <ReEvaluationProvider>
      <EditReEvaluationInner />
    </ReEvaluationProvider>
  );
}
