import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import { PatientBalanceHistoryTable } from 'src/components/patientBalance/PatientBalanceHistoryTable';
import { getFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';
import { mockDailyRevenueRes } from 'src/api/dailyRevenue/dailyRevenueData';
import type { DailyRevenueApiResponse } from 'src/types/dailyRevenue';

export default function PatientBalance() {
  const { t } = useTranslation();
  const [patientId, setPatientId] = useState<string>('');

  const { data: patientsData } = useSWR<typeof mockPatientsRes>(
    '/api/patients',
    getFetcher,
    { fallbackData: mockPatientsRes }
  );
  const { data: revenueData } = useSWR<DailyRevenueApiResponse>(
    '/api/daily-revenue',
    getFetcher,
    { fallbackData: mockDailyRevenueRes }
  );

  const patients = patientsData?.data ?? mockPatientsRes.data;
  const revenueEntries = revenueData?.data ?? mockDailyRevenueRes.data;

  const selectedPatient = useMemo(
    () => patients.find((p) => p.id === patientId),
    [patients, patientId]
  );
  const historyEntries = useMemo(
    () => (patientId ? revenueEntries.filter((e) => e.patientId === patientId) : []),
    [revenueEntries, patientId]
  );

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('patientBalance.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('patientBalance.title')} items={BCrumb} />
      <TitleCard title={t('patientBalance.title')}>
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-2 max-w-2xl">
            <div>
              <label className="text-sm font-medium mb-2 block">
                {t('patientBalance.selectPatient')}
              </label>
              <Select value={patientId} onValueChange={setPatientId}>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder={t('patientBalance.selectPatientPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  {patients.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name} — {p.phone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {selectedPatient && (
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t('patientBalance.currentBalance')}
                </label>
                <div
                  className={`text-2xl font-semibold ${
                    selectedPatient.balance < 0 ? 'text-error' : ''
                  }`}
                >
                  {selectedPatient.balance}
                </div>
              </div>
            )}
          </div>

          {!patientId && (
            <p className="text-bodytext">{t('patientBalance.noPatientSelected')}</p>
          )}

          {patientId && (
            <div>
              <h3 className="text-base font-semibold mb-3">
                {t('patientBalance.historyTitle')}
              </h3>
              <PatientBalanceHistoryTable entries={historyEntries} />
            </div>
          )}
        </div>
      </TitleCard>
    </>
  );
}
