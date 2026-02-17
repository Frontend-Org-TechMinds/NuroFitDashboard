import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { InventoryItem, WarehouseMovement, WarehouseMovementType } from 'src/types/inventory';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
import { mockInventoryRes } from 'src/api/inventory/inventoryData';
import { mockWarehouseMovementsRes } from 'src/api/inventory/warehouseMovementsData';

interface InventoryContextType {
  items: InventoryItem[];
  movements: WarehouseMovement[];
  loading: boolean;
  error: Error | null;
  addItem: (payload: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateItem: (id: string, payload: Partial<InventoryItem>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  /** Record receive (in), issue (out), or adjustment. Updates item quantity and appends movement. */
  recordMovement: (
    itemId: string,
    type: WarehouseMovementType,
    quantityDelta: number,
    takenBy: string,
    reason?: string
  ) => Promise<void>;
  refetch: () => void;
}

export const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const API_INVENTORY = '/api/inventory';
const API_WAREHOUSE_MOVEMENTS = '/api/warehouse-movements';

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{
    status: number;
    msg: string;
    data: InventoryItem[];
  }>(API_INVENTORY, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockInventoryRes,
  });

  const { data: movementsData, mutate: mutateMovements } = useSWR<{
    status: number;
    msg: string;
    data: WarehouseMovement[];
  }>(API_WAREHOUSE_MOVEMENTS, getFetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    fallbackData: mockWarehouseMovementsRes,
  });

  const items = data?.data ?? mockInventoryRes.data;
  const movements = movementsData?.data ?? mockWarehouseMovementsRes.data;

  const refetch = useCallback(() => {
    mutate();
    mutateMovements();
  }, [mutate, mutateMovements]);

  const addItem = useCallback(
    async (payload: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => {
      const t = new Date().toISOString();
      const newItem: InventoryItem = {
        ...payload,
        id: `inv-${Date.now()}`,
        createdAt: t,
        updatedAt: t,
      };
      try {
        await postFetcher(API_INVENTORY, newItem);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...items, newItem] },
          false
        );
      }
    },
    [items, mutate]
  );

  const updateItem = useCallback(
    async (id: string, payload: Partial<InventoryItem>) => {
      const existing = items.find((r) => r.id === id);
      if (!existing) return;
      const updated: InventoryItem = {
        ...existing,
        ...payload,
        id: existing.id,
        updatedAt: new Date().toISOString(),
      };
      try {
        await putFetcher(`${API_INVENTORY}/${id}`, updated);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: items.map((r) => (r.id === id ? updated : r)) },
          false
        );
      }
    },
    [items, mutate]
  );

  const deleteItem = useCallback(
    async (id: string) => {
      try {
        await deleteFetcher(`${API_INVENTORY}/${id}`, { id });
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: items.filter((r) => r.id !== id) },
          false
        );
      }
    },
    [items, mutate]
  );

  const recordMovement = useCallback(
    async (
      itemId: string,
      type: WarehouseMovementType,
      quantityDelta: number,
      takenBy: string,
      reason?: string
    ) => {
      const item = items.find((i) => i.id === itemId);
      if (!item) return;
      const quantityAfter = item.quantity + quantityDelta;
      if (quantityAfter < 0) return;
      const now = new Date().toISOString();
      const newMovement: WarehouseMovement = {
        id: `mov-${Date.now()}`,
        itemId,
        type,
        quantityDelta,
        quantityAfter,
        takenBy,
        reason,
        createdAt: now,
      };
      const updatedItem: InventoryItem = {
        ...item,
        quantity: quantityAfter,
        updatedAt: now,
      };
      try {
        await postFetcher(API_WAREHOUSE_MOVEMENTS, newMovement);
        await putFetcher(`${API_INVENTORY}/${itemId}`, updatedItem);
        await mutate();
        await mutateMovements();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: items.map((i) => (i.id === itemId ? updatedItem : i)) },
          false
        );
        await mutateMovements(
          { status: 200, msg: 'success', data: [...movements, newMovement] },
          false
        );
      }
    },
    [items, movements, mutate, mutateMovements]
  );

  const value: InventoryContextType = {
    items,
    movements,
    loading: isLoading,
    error: error ?? null,
    addItem,
    updateItem,
    deleteItem,
    recordMovement,
    refetch,
  };

  return (
    <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
  );
};
