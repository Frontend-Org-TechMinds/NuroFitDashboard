import { useState, useContext, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { PatientsProvider, PatientsContext } from 'src/context/patientContext';
import {
  PatientForm,
  patientToFormValues,
  type PatientFormValues,
} from 'src/components/patients/PatientForm';

function EditPatientInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error('EditPatientInner must be used within PatientsProvider');
  const { patients, updatePatient } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const patient = useMemo(() => patients.find((p) => p.id === id), [patients, id]);
  const defaultValues: PatientFormValues = patient
    ? patientToFormValues(patient)
    : {
        type: 'external',
        name: '',
        age: 0,
        phone: '',
        referralSource: '',
        firstAssessmentAt: '',
        companionPhone: '',
        balance: 0,
        status: 'in_treatment',
      };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('patients.list.title'), to: '/reception/patients' },
    { title: t('patients.edit.title') },
  ];

  const handleSubmit = async (data: PatientFormValues) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await updatePatient(id, {
        type: data.type,
        name: data.name,
        age: data.age,
        phone: data.phone,
        referralSource: data.referralSource || undefined,
        firstAssessmentAt: data.firstAssessmentAt || undefined,
        companionPhone: data.companionPhone || undefined,
        balance: data.balance,
        status: data.status,
      });
      navigate('/reception/patients');
    } finally {
      setIsSaving(false);
    }
  };

  if (!patient) {
    return (
      <>
        <BreadcrumbComp title={t('patients.edit.title')} items={BCrumb} />
        <TitleCard title={t('patients.edit.title')}>
          <p className="text-bodytext">{t('patients.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/reception/patients">{t('patients.edit.backToPatients')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('patients.edit.title')} items={BCrumb} />
      <TitleCard title={t('patients.edit.title')}>
        <PatientForm
          defaultValues={defaultValues}
          isEdit
          isSaving={isSaving}
          onCancel={() => navigate('/reception/patients')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function EditPatient() {
  return (
    <PatientsProvider>
      <EditPatientInner />
    </PatientsProvider>
  );
}
