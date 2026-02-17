import type { CustodyEntry, CustodyApiResponse } from 'src/types/custody';

function mk(
  id: string,
  type: CustodyEntry['type'],
  amount: number,
  purpose: string,
  createdAt: string,
  recipient?: string
): CustodyEntry {
  return {
    id,
    type,
    amount,
    purpose,
    recipient,
    createdAt,
  };
}

/** Mock custody entries for development / fallback when API is unavailable */
export const mockCustodyEntries: CustodyEntry[] = [
  mk('cust-1', 'deposit', 1000, 'Daily session fees', '2025-02-15T09:00:00Z'),
  mk('cust-2', 'withdrawal', 200, 'Office supplies', '2025-02-15T10:30:00Z', 'Supplier A'),
  mk('cust-3', 'deposit', 500, 'Patient payment', '2025-02-15T14:00:00Z'),
];

export const mockCustodyRes: CustodyApiResponse = {
  status: 200,
  msg: 'success',
  data: mockCustodyEntries,
};
