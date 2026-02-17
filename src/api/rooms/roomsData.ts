import type { Room, RoomsApiResponse } from 'src/types/room';

const nowIso = () => new Date().toISOString();

function mk(
  id: string,
  name: string,
  type: Room['type'],
  bedCount: number,
  capacity: number,
  occupancyStatus?: Room['occupancyStatus'],
  notes?: string
): Room {
  const t = nowIso();
  return {
    id,
    name,
    type,
    bedCount,
    capacity,
    occupancyStatus,
    notes,
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock rooms for development / fallback when API is unavailable */
export const mockRooms: Room[] = [
  mk('room-1', 'Suite 101', 'accommodation', 2, 2, 'vacant', 'First floor'),
  mk('room-2', 'Suite 102', 'accommodation', 1, 1, 'occupied', 'First floor'),
  mk('room-3', 'Room 201', 'accommodation', 3, 3, 'partial', undefined),
  mk('part-1', 'Hydrotherapy', 'session', 0, 4, undefined, 'Pool area'),
  mk('part-2', 'Gym A', 'session', 0, 6, undefined, 'Main gym'),
  mk('part-3', 'Speech Room', 'session', 0, 2, undefined, undefined),
];

export const mockRoomsRes: RoomsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockRooms,
};
