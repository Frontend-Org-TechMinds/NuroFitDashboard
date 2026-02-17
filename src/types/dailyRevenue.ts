/** Income (e.g. session fee) vs withdrawal */
export type DailyRevenueEntryType = 'income' | 'withdrawal';

export type PaymentMethod = 'cash' | 'card' | 'transfer' | 'other';

export interface DailyRevenueEntry {
  id: string;
  type: DailyRevenueEntryType;
  patientId: string;
  /** Amount (positive) */
  amount: number;
  paymentMethod: PaymentMethod;
  /** Patient balance after this entry */
  balanceAfter: number;
  /** For withdrawals */
  reason?: string;
  branchId?: string;
  createdAt: string;
}

export interface DailyRevenueApiResponse {
  status: number;
  msg: string;
  data: DailyRevenueEntry[];
}
