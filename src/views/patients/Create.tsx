import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { PatientsProvider, PatientsContext } from 'src/context/patientContext';
import { PatientForm, type PatientFormValues } from 'src/components/patients/PatientForm';

const defaultValues: PatientFormValues = {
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

function CreatePatientInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error('CreatePatientInner must be used within PatientsProvider');
  const { addPatient } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('patients.list.title'), to: '/reception/patients' },
    { title: t('patients.add.title') },
  ];

  const handleSubmit = async (data: PatientFormValues) => {
    setIsSaving(true);
    try {
      await addPatient({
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

  return (
    <>
      <BreadcrumbComp title={t('patients.add.title')} items={BCrumb} />
      <TitleCard title={t('patients.add.title')}>
        <PatientForm
          defaultValues={defaultValues}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/reception/patients')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreatePatient() {
  return (
    <PatientsProvider>
      <CreatePatientInner />
    </PatientsProvider>
  );
}
