/** Room purpose: patient accommodation (stay) vs session/partition (treatment) */
export type RoomType = 'accommodation' | 'session';

/** Occupancy for accommodation rooms */
export type OccupancyStatus = 'vacant' | 'occupied' | 'partial';

/** Partition (sub-area) inside a room/suite */
export interface Partition {
  id?: string;
  name: string;
}

export interface Room {
  id: string;
  name: string;
  /** accommodation = patient stay; session = partition for treatment sessions */
  type: RoomType;
  /** Number of beds (accommodation only). For session rooms this is 0 or omitted. */
  bedCount: number;
  /** How many people the room can take (patients for accommodation, participants for session) */
  capacity: number;
  /** For accommodation: current occupancy. For session rooms not used. */
  occupancyStatus?: OccupancyStatus;
  /** Optional notes (e.g. floor, equipment) */
  notes?: string;
  /** Image URLs or data URLs for room/suite photos */
  images?: string[];
  /** Partitions (e.g. Partition 1, Partition 2) inside this room */
  partitions?: Partition[];
  /** Future: branchId for multi-branch */
  branchId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RoomsApiResponse {
  status: number;
  msg: string;
  data: Room[];
}
