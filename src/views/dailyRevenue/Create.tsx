import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { DailyRevenueProvider, DailyRevenueContext } from 'src/context/dailyRevenueContext';
import {
  DailyRevenueForm,
  type DailyRevenueFormValues,
} from 'src/components/dailyRevenue/DailyRevenueForm';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';
import type { Patient } from 'src/types/patient';

const defaultValues: DailyRevenueFormValues = {
  type: 'income',
  patientId: '',
  amount: 0,
  paymentMethod: 'cash',
  reason: '',
};

function CreateDailyRevenueInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(DailyRevenueContext);
  if (!ctx) throw new Error('CreateDailyRevenueInner must be used within DailyRevenueProvider');
  const { addEntry } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const { data: patientsData, mutate: mutatePatients } = useSWR<{
    status: number;
    msg: string;
    data: Patient[];
  }>('/api/patients', getFetcher, { fallbackData: mockPatientsRes });
  const patients = patientsData?.data ?? mockPatientsRes.data;

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('dailyRevenue.list.title'), to: '/reception/daily-revenue' },
    { title: t('dailyRevenue.add.title') },
  ];

  const handleSubmit = async (data: DailyRevenueFormValues) => {
    const patient = patients.find((p) => p.id === data.patientId);
    if (!patient) return;
    const balanceAfter =
      data.type === 'income'
        ? patient.balance + data.amount
        : patient.balance - data.amount;
    const createdAt = new Date().toISOString();

    setIsSaving(true);
    try {
      await addEntry({
        type: data.type,
        patientId: data.patientId,
        amount: data.amount,
        paymentMethod: data.paymentMethod,
        balanceAfter,
        reason: data.reason || undefined,
        createdAt,
      });
      try {
        await putFetcher(`/api/patients/${data.patientId}`, {
          ...patient,
          balance: balanceAfter,
          updatedAt: createdAt,
        });
        await mutatePatients();
      } catch {
        // Revenue already recorded; patient balance update may fail when API is mock
      }
      navigate('/reception/daily-revenue');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <BreadcrumbComp title={t('dailyRevenue.add.title')} items={BCrumb} />
      <TitleCard title={t('dailyRevenue.add.title')}>
        <DailyRevenueForm
          defaultValues={defaultValues}
          patients={patients}
          isSaving={isSaving}
          onCancel={() => navigate('/reception/daily-revenue')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateDailyRevenue() {
  return (
    <DailyRevenueProvider>
      <CreateDailyRevenueInner />
    </DailyRevenueProvider>
  );
}
