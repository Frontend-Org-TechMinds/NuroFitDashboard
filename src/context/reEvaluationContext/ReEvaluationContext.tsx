import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { ReEvaluationAppointment } from 'src/types/reEvaluation';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
import { mockReEvaluationsRes } from 'src/api/reEvaluation/reEvaluationData';

interface ReEvaluationContextType {
  reEvaluations: ReEvaluationAppointment[];
  loading: boolean;
  error: Error | null;
  addReEvaluation: (payload: Omit<ReEvaluationAppointment, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateReEvaluation: (id: string, payload: Partial<ReEvaluationAppointment>) => Promise<void>;
  deleteReEvaluation: (id: string) => Promise<void>;
  refetch: () => void;
}

export const ReEvaluationContext = createContext<ReEvaluationContextType | undefined>(undefined);

const API_RE_EVALUATION = '/api/re-evaluation';

export const ReEvaluationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: ReEvaluationAppointment[];
  }>(API_RE_EVALUATION, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockReEvaluationsRes,
  });

  const reEvaluations = data?.data ?? mockReEvaluationsRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addReEvaluation = useCallback(
    async (payload: Omit<ReEvaluationAppointment, 'id' | 'createdAt' | 'updatedAt'>) => {
      const t = new Date().toISOString();
      const newItem: ReEvaluationAppointment = {
        ...payload,
        id: `re-${Date.now()}`,
        createdAt: t,
        updatedAt: t,
      };
      try {
        await postFetcher(API_RE_EVALUATION, newItem);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...reEvaluations, newItem] },
          false
        );
      }
    },
    [reEvaluations, mutate]
  );

  const updateReEvaluation = useCallback(
    async (id: string, payload: Partial<ReEvaluationAppointment>) => {
      const existing = reEvaluations.find((r) => r.id === id);
      if (!existing) return;
      const updated: ReEvaluationAppointment = {
        ...existing,
        ...payload,
        id: existing.id,
        updatedAt: new Date().toISOString(),
      };
      try {
        await putFetcher(`${API_RE_EVALUATION}/${id}`, updated);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: reEvaluations.map((r) => (r.id === id ? updated : r)) },
          false
        );
      }
    },
    [reEvaluations, mutate]
  );

  const deleteReEvaluation = useCallback(
    async (id: string) => {
      try {
        await deleteFetcher(`${API_RE_EVALUATION}/${id}`, { id });
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: reEvaluations.filter((r) => r.id !== id) },
          false
        );
      }
    },
    [reEvaluations, mutate]
  );

  const value: ReEvaluationContextType = {
    reEvaluations,
    loading: isLoading,
    error: error ?? null,
    addReEvaluation,
    updateReEvaluation,
    deleteReEvaluation,
    refetch,
  };

  return (
    <ReEvaluationContext.Provider value={value}>{children}</ReEvaluationContext.Provider>
  );
};
