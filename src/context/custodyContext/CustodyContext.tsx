import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { CustodyEntry } from 'src/types/custody';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';
import { mockCustodyRes } from 'src/api/custody/custodyData';

interface CustodyContextType {
  entries: CustodyEntry[];
  loading: boolean;
  error: Error | null;
  addEntry: (payload: Omit<CustodyEntry, 'id'>) => Promise<void>;
  refetch: () => void;
}

export const CustodyContext = createContext<CustodyContextType | undefined>(undefined);

const API_CUSTODY = '/api/custody';

export const CustodyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: CustodyEntry[];
  }>(API_CUSTODY, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockCustodyRes,
  });

  const entries = data?.data ?? mockCustodyRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addEntry = useCallback(
    async (payload: Omit<CustodyEntry, 'id'>) => {
      const newItem: CustodyEntry = {
        ...payload,
        id: `cust-${Date.now()}`,
      };
      try {
        await postFetcher(API_CUSTODY, newItem);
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

  const value: CustodyContextType = {
    entries,
    loading: isLoading,
    error: error ?? null,
    addEntry,
    refetch,
  };

  return (
    <CustodyContext.Provider value={value}>{children}</CustodyContext.Provider>
  );
};
