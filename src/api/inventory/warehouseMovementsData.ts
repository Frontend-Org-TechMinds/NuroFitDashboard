import type { WarehouseMovement, WarehouseMovementsApiResponse } from 'src/types/inventory';

function mk(
  id: string,
  itemId: string,
  type: WarehouseMovement['type'],
  quantityDelta: number,
  quantityAfter: number,
  takenBy: string,
  createdAt: string,
  reason?: string
): WarehouseMovement {
  return {
    id,
    itemId,
    type,
    quantityDelta,
    quantityAfter,
    takenBy,
    reason,
    createdAt,
  };
}

/** Mock warehouse movements for development / fallback */
export const mockWarehouseMovements: WarehouseMovement[] = [
  mk('mov-1', 'inv-1', 'in', 20, 70, 'Reception - Sara', '2025-02-14T10:00:00Z', 'New supply'),
  mk('mov-2', 'inv-2', 'out', -30, 170, 'Nurse - Ahmed', '2025-02-14T11:30:00Z', 'Daily use'),
  mk('mov-3', 'inv-1', 'out', -10, 60, 'Reception - Sara', '2025-02-15T09:00:00Z', 'Clinic request'),
];

export const mockWarehouseMovementsRes: WarehouseMovementsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockWarehouseMovements,
};
