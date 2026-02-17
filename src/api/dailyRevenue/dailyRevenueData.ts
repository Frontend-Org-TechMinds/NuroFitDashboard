import type { DailyRevenueEntry, DailyRevenueApiResponse } from 'src/types/dailyRevenue';

function mk(
  id: string,
  type: DailyRevenueEntry['type'],
  patientId: string,
  amount: number,
  paymentMethod: DailyRevenueEntry['paymentMethod'],
  balanceAfter: number,
  createdAt: string,
  reason?: string
): DailyRevenueEntry {
  return {
    id,
    type,
    patientId,
    amount,
    paymentMethod,
    balanceAfter,
    reason,
    createdAt,
  };
}

/** Mock daily revenue entries for development / fallback when API is unavailable */
export const mockDailyRevenueEntries: DailyRevenueEntry[] = [
  mk('rev-1', 'income', 'pat-1', 500, 'cash', 1000, '2025-02-14T10:00:00Z'),
  mk('rev-2', 'withdrawal', 'pat-2', 200, 'card', -400, '2025-02-14T11:30:00Z', 'Refund'),
  mk('rev-3', 'income', 'pat-1', 300, 'transfer', 1300, '2025-02-15T09:00:00Z'),
];

export const mockDailyRevenueRes: DailyRevenueApiResponse = {
  status: 200,
  msg: 'success',
  data: mockDailyRevenueEntries,
};
