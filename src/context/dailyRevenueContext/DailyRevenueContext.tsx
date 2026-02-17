import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { DailyRevenueEntry } from 'src/types/dailyRevenue';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';
import { mockDailyRevenueRes } from 'src/api/dailyRevenue/dailyRevenueData';

interface DailyRevenueContextType {
  entries: DailyRevenueEntry[];
  loading: boolean;
  error: Error | null;
  addEntry: (payload: Omit<DailyRevenueEntry, 'id'>) => Promise<void>;
  refetch: () => void;
}

export const DailyRevenueContext = createContext<DailyRevenueContextType | undefined>(undefined);

const API_DAILY_REVENUE = '/api/daily-revenue';

export const DailyRevenueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: DailyRevenueEntry[];
  }>(API_DAILY_REVENUE, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockDailyRevenueRes,
  });

  const entries = data?.data ?? mockDailyRevenueRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addEntry = useCallback(
    async (payload: Omit<DailyRevenueEntry, 'id'>) => {
      const newItem: DailyRevenueEntry = {
        ...payload,
        id: `rev-${Date.now()}`,
      };
      try {
        await postFetcher(API_DAILY_REVENUE, newItem);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...entries, newItem] },
          false
        );
      }
    },
    [entries, mutate]
  );

  const value: DailyRevenueContextType = {
    entries,
    loading: isLoading,
    error: error ?? null,
    addEntry,
    refetch,
  };

  return (
    <DailyRevenueContext.Provider value={value}>{children}</DailyRevenueContext.Provider>
  );
};
