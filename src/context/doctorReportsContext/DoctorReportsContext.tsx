import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { DoctorReport } from 'src/types/doctorReport';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';
import { mockDoctorReportsRes } from 'src/api/doctorReports/doctorReportsData';

interface DoctorReportsContextType {
  reports: DoctorReport[];
  loading: boolean;
  error: Error | null;
  addReport: (payload: Omit<DoctorReport, 'id' | 'createdAt'>) => Promise<void>;
  refetch: () => void;
}

export const DoctorReportsContext = createContext<DoctorReportsContextType | undefined>(undefined);

const API_DOCTOR_REPORTS = '/api/doctor-reports';

export const DoctorReportsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: DoctorReport[];
  }>(API_DOCTOR_REPORTS, getFetcher, {
    revalidateOnFocus: true,
    fallbackData: mockDoctorReportsRes,
  });

  const reports = data?.data ?? mockDoctorReportsRes.data;

  const refetch = useCallback(() => mutate(), [mutate]);

  const addReport = useCallback(
    async (payload: Omit<DoctorReport, 'id' | 'createdAt'>) => {
      const now = new Date().toISOString();
      const newReport: DoctorReport = {
        ...payload,
        id: `rep-${Date.now()}`,
        createdAt: now,
      };
      try {
        await postFetcher(API_DOCTOR_REPORTS, newReport);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...reports, newReport] },
          false
        );
      }
    },
    [reports, mutate]
  );

  const value: DoctorReportsContextType = {
    reports,
    loading: isLoading,
    error: error ?? null,
    addReport,
    refetch,
  };

  return (
    <DoctorReportsContext.Provider value={value}>{children}</DoctorReportsContext.Provider>
  );
};
