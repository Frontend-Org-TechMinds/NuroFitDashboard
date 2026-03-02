import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { Room } from 'src/types/room';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
import { mockRoomsRes } from 'src/api/rooms/roomsData';

interface RoomsContextType {
  rooms: Room[];
  loading: boolean;
  error: Error | null;
  addRoom: (room: Omit<Room, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateRoom: (id: string, room: Partial<Room>) => Promise<void>;
  deleteRoom: (id: string) => Promise<void>;
  refetch: () => void;
}

export const RoomsContext = createContext<RoomsContextType | undefined>(undefined);

const API_ROOMS = '/api/nf/rooms';

/** Fetcher that returns mock data when API is unavailable (e.g. returns HTML). */
const roomsFetcher = async (
  url: string
): Promise<{ status: number; msg: string; data: Room[] }> => {
  try {
    return await getFetcher(url);
  } catch {
    return mockRoomsRes;
  }
};

export const RoomsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, error, isLoading, mutate } = useSWR<{ status: number; msg: string; data: Room[] }>(
    API_ROOMS,
    roomsFetcher,
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      fallbackData: mockRoomsRes,
    }
  );

  const rooms = data?.data ?? mockRoomsRes.data;

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  const addRoom = useCallback(
    async (payload: Omit<Room, 'id' | 'createdAt' | 'updatedAt'>) => {
      const t = new Date().toISOString();
      const newRoom: Room = {
        ...payload,
        id: `room-${Date.now()}`,
        createdAt: t,
        updatedAt: t,
      };
      try {
        await postFetcher(API_ROOMS, newRoom);
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: [...rooms, newRoom] },
          false
        );
      }
    },
    [rooms, mutate]
  );

  const updateRoom = useCallback(
    async (id: string, payload: Partial<Room>) => {
      const existing = rooms.find((r) => r.id === id);
      if (!existing) return;
      const updated: Room = {
        ...existing,
        ...payload,
        id: existing.id,
        updatedAt: new Date().toISOString(),
      };
      try {
        await putFetcher(`${API_ROOMS}/${id}`, updated);
        await mutate();
      } catch {
        await mutate(
          {
            status: 200,
            msg: 'success',
            data: rooms.map((r) => (r.id === id ? updated : r)),
          },
          false
        );
      }
    },
    [rooms, mutate]
  );

  const deleteRoom = useCallback(
    async (id: string) => {
      try {
        await deleteFetcher(`${API_ROOMS}/${id}`, { id });
        await mutate();
      } catch {
        await mutate(
          { status: 200, msg: 'success', data: rooms.filter((r) => r.id !== id) },
          false
        );
      }
    },
    [rooms, mutate]
  );

  const value: RoomsContextType = {
    rooms,
    loading: isLoading,
    error: error ?? null,
    addRoom,
    updateRoom,
    deleteRoom,
    refetch,
  };

  return <RoomsContext.Provider value={value}>{children}</RoomsContext.Provider>;
};
