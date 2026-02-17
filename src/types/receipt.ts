export interface Receipt {
  id: string;
  /** Recipient / patient name */
  name: string;
  /** Amount in numbers */
  amount: number;
  /** Amount in letters (e.g. "Five hundred pounds only") */
  amountInLetters: string;
  /** Number of sessions */
  numberOfSessions: number;
  branchId?: string;
  createdAt: string;
}

export interface ReceiptsApiResponse {
  status: number;
  msg: string;
  data: Receipt[];
}
