import type { Receipt, ReceiptsApiResponse } from 'src/types/receipt';

function mk(
  id: string,
  name: string,
  amount: number,
  amountInLetters: string,
  numberOfSessions: number,
  createdAt: string
): Receipt {
  return {
    id,
    name,
    amount,
    amountInLetters,
    numberOfSessions,
    createdAt,
  };
}

/** Mock receipts for development / fallback when API is unavailable */
export const mockReceipts: Receipt[] = [
  mk('rec-1', 'Ahmed Hassan', 500, 'Five hundred only', 5, '2025-02-14T10:00:00Z'),
  mk('rec-2', 'Sara Mohamed', 300, 'Three hundred only', 3, '2025-02-15T11:00:00Z'),
];

export const mockReceiptsRes: ReceiptsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockReceipts,
};
