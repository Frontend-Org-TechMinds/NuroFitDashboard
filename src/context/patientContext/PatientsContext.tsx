import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { Patient } from 'src/types/patient';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
import { mockPatientsRes } from 'src/api/patients/patientsData';

interface PatientsContextType {
  patients: Patient[];
  loading: boolean;
  error: Error | null;
  addPatient: (patient: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updatePatient: (id: string, patient: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
  refetch: () => void;
}

export const PatientsContext = createContext<PatientsContextType | undefined>(undefined);

const API_PATIENTS = '/api/patients';

export const PatientsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: Patient[];
  }>(API_PATIENTS, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockPatientsRes,
  });

  const patients = data?.data ?? mockPatientsRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addPatient = useCallback(
    async (payload: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>) => {
      const t = new Date().toISOString();
      const newPatient: Patient = {
        ...payload,
        id: `pat-${Date.now()}`,
        createdAt: t,
        updatedAt: t,
      };
      try {
        await postFetcher(API_PATIENTS, newPatient);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...patients, newPatient] },
          false
        );
      }
    },
    [patients, mutate]
  );

  const updatePatient = useCallback(
    async (id: string, payload: Partial<Patient>) => {
      const existing = patients.find((p) => p.id === id);
      if (!existing) return;
      const updated: Patient = {
        ...existing,
        ...payload,
        id: existing.id,
        updatedAt: new Date().toISOString(),
      };
      try {
        await putFetcher(`${API_PATIENTS}/${id}`, updated);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: patients.map((p) => (p.id === id ? updated : p)) },
          false
        );
      }
    },
    [patients, mutate]
  );

  const deletePatient = useCallback(
    async (id: string) => {
      try {
        await deleteFetcher(`${API_PATIENTS}/${id}`, { id });
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: patients.filter((p) => p.id !== id) },
          false
        );
      }
    },
    [patients, mutate]
  );

  const value: PatientsContextType = {
    patients,
    loading: isLoading,
    error: error ?? null,
    addPatient,
    updatePatient,
    deletePatient,
    refetch,
  };

  return (
    <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>
  );
};
