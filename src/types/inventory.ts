export interface InventoryItem {
  id: string;
  name: string;
  code: string;
  category?: string;
  quantity: number;
  unit: string;
  minQuantity: number;
  branchId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface InventoryApiResponse {
  status: number;
  msg: string;
  data: InventoryItem[];
}

/** Movement type: receive stock, issue (take out), or adjustment */
export type WarehouseMovementType = 'in' | 'out' | 'adjustment';

export interface WarehouseMovement {
  id: string;
  itemId: string;
  type: WarehouseMovementType;
  /** Positive for in, negative for out; for adjustment = new quantity delta or set */
  quantityDelta: number;
  /** Quantity after this movement */
  quantityAfter: number;
  /** Who took/received (staff name or user id) */
  takenBy: string;
  reason?: string;
  branchId?: string;
  createdAt: string;
}

export interface WarehouseMovementsApiResponse {
  status: number;
  msg: string;
  data: WarehouseMovement[];
}
