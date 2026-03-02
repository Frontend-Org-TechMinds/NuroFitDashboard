import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { Complaint } from 'src/types/complaint';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
import { mockComplaintsRes } from 'src/api/complaints/complaintsData';

interface ComplaintsContextType {
  complaints: Complaint[];
  loading: boolean;
  error: Error | null;
  addComplaint: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateComplaint: (id: string, complaint: Partial<Complaint>) => Promise<void>;
  deleteComplaint: (id: string) => Promise<void>;
  refetch: () => void;
}

export const ComplaintsContext = createContext<ComplaintsContextType | undefined>(undefined);

const API_COMPLAINTS = '/api/complaints';

/** Fetcher that returns mock data when API is unavailable (e.g. returns HTML). */
const complaintsFetcher = async (
  url: string
): Promise<{ status: number; msg: string; data: Complaint[] }> => {
  try {
    return await getFetcher(url);
  } catch {
    return mockComplaintsRes;
  }
};

export const ComplaintsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: Complaint[];
  }>(API_COMPLAINTS, complaintsFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockComplaintsRes,
  });

  const complaints = data?.data ?? mockComplaintsRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addComplaint = useCallback(
    async (payload: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>) => {
      const t = new Date().toISOString();
      const newComplaint: Complaint = {
        ...payload,
        id: `comp-${Date.now()}`,
        createdAt: t,
        updatedAt: t,
      };
      try {
        await postFetcher(API_COMPLAINTS, newComplaint);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...complaints, newComplaint] },
          false
        );
      }
    },
    [complaints, mutate]
  );

  const updateComplaint = useCallback(
    async (id: string, payload: Partial<Complaint>) => {
      const existing = complaints.find((c) => c.id === id);
      if (!existing) return;
      const updated: Complaint = {
        ...existing,
        ...payload,
        id: existing.id,
        updatedAt: new Date().toISOString(),
      };
      try {
        await putFetcher(`${API_COMPLAINTS}/${id}`, updated);
        await mutate();
      } catch {
        await mutate(
          {
            status: 200,
            msg: 'success',
            data: complaints.map((c) => (c.id === id ? updated : c)),
          },
          false
        );
      }
    },
    [complaints, mutate]
  );

  const deleteComplaint = useCallback(
    async (id: string) => {
      try {
        await deleteFetcher(`${API_COMPLAINTS}/${id}`, { id });
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: complaints.filter((c) => c.id !== id) },
          false
        );
      }
    },
    [complaints, mutate]
  );

  const value: ComplaintsContextType = {
    complaints,
    loading: isLoading,
    error: error ?? null,
    addComplaint,
    updateComplaint,
    deleteComplaint,
    refetch,
  };

  return (
    <ComplaintsContext.Provider value={value}>{children}</ComplaintsContext.Provider>
  );
};
