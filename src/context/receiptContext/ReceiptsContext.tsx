import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { Receipt } from 'src/types/receipt';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';
import { mockReceiptsRes } from 'src/api/receipts/receiptsData';

interface ReceiptsContextType {
  receipts: Receipt[];
  loading: boolean;
  error: Error | null;
  addReceipt: (payload: Omit<Receipt, 'id'>) => Promise<void>;
  refetch: () => void;
}

export const ReceiptsContext = createContext<ReceiptsContextType | undefined>(undefined);

const API_RECEIPTS = '/api/receipts';

export const ReceiptsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: Receipt[];
  }>(API_RECEIPTS, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockReceiptsRes,
  });

  const receipts = data?.data ?? mockReceiptsRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addReceipt = useCallback(
    async (payload: Omit<Receipt, 'id'>) => {
      const newItem: Receipt = {
        ...payload,
        id: `rec-${Date.now()}`,
      };
      try {
        await postFetcher(API_RECEIPTS, newItem);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...receipts, newItem] },
          false
        );
      }
    },
    [receipts, mutate]
  );

  const value: ReceiptsContextType = {
    receipts,
    loading: isLoading,
    error: error ?? null,
    addReceipt,
    refetch,
  };

  return (
    <ReceiptsContext.Provider value={value}>{children}</ReceiptsContext.Provider>
  );
};
