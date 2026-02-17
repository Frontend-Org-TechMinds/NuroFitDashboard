/** Deposit or withdrawal */
export type CustodyEntryType = 'deposit' | 'withdrawal';

export interface CustodyEntry {
  id: string;
  type: CustodyEntryType;
  amount: number;
  purpose: string;
  /** For withdrawals only */
  recipient?: string;
  branchId?: string;
  createdAt: string;
}

export interface CustodyApiResponse {
  status: number;
  msg: string;
  data: CustodyEntry[];
}
