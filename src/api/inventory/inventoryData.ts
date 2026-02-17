import type { InventoryItem, InventoryApiResponse } from 'src/types/inventory';

const nowIso = () => new Date().toISOString();

function mk(
  id: string,
  name: string,
  code: string,
  quantity: number,
  unit: string,
  minQuantity: number,
  category?: string
): InventoryItem {
  const t = nowIso();
  return {
    id,
    name,
    code,
    category,
    quantity,
    unit,
    minQuantity,
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock inventory items for development / fallback when API is unavailable */
export const mockInventoryItems: InventoryItem[] = [
  mk('inv-1', 'Bandages (box)', 'BAND-001', 50, 'box', 10, 'Medical'),
  mk('inv-2', 'Disposable gloves', 'GLOV-001', 200, 'pcs', 50, 'Medical'),
  mk('inv-3', 'Cleaning solution', 'CLN-001', 5, 'L', 2, 'Supplies'),
];

export const mockInventoryRes: InventoryApiResponse = {
  status: 200,
  msg: 'success',
  data: mockInventoryItems,
};
