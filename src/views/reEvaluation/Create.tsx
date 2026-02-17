import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { ReEvaluationProvider, ReEvaluationContext } from 'src/context/reEvaluationContext';
import {
  ReEvaluationForm,
  type ReEvaluationFormValues,
} from 'src/components/reEvaluation/ReEvaluationForm';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';

const defaultValues: ReEvaluationFormValues = {
  patientId: '',
  patientType: 'external',
  reEvaluationAt: '',
  status: 'scheduled',
  notes: '',
};

function CreateReEvaluationInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(ReEvaluationContext);
  if (!ctx) throw new Error('CreateReEvaluationInner must be used within ReEvaluationProvider');
  const { addReEvaluation } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const { data: patientsData } = useSWR<typeof mockPatientsRes>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const patients = patientsData?.data ?? mockPatientsRes.data;

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('reEvaluation.list.title'), to: '/reception/re-evaluation' },
    { title: t('reEvaluation.add.title') },
  ];

  const handleSubmit = async (data: ReEvaluationFormValues) => {
    setIsSaving(true);
    try {
      await addReEvaluation({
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

  return (
    <>
      <BreadcrumbComp title={t('reEvaluation.add.title')} items={BCrumb} />
      <TitleCard title={t('reEvaluation.add.title')}>
        <ReEvaluationForm
          defaultValues={defaultValues}
          patients={patients}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/reception/re-evaluation')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateReEvaluation() {
  return (
    <ReEvaluationProvider>
      <CreateReEvaluationInner />
    </ReEvaluationProvider>
  );
}
