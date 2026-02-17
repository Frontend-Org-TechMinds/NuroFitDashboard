import { useTranslation } from 'react-i18next';
import { Badge } from 'src/components/ui/badge';
import type { DailyRevenueEntry } from 'src/types/dailyRevenue';
import { format } from 'date-fns';

const typeKeys: Record<DailyRevenueEntry['type'], string> = {
  income: 'patientBalance.typeIncome',
  withdrawal: 'patientBalance.typeWithdrawal',
};
const paymentKeys: Record<DailyRevenueEntry['paymentMethod'], string> = {
  cash: 'dailyRevenue.list.paymentCash',
  card: 'dailyRevenue.list.paymentCard',
  transfer: 'dailyRevenue.list.paymentTransfer',
  other: 'dailyRevenue.list.paymentOther',
};

interface PatientBalanceHistoryTableProps {
  entries: DailyRevenueEntry[];
}

export function PatientBalanceHistoryTable({ entries }: PatientBalanceHistoryTableProps) {
  const { t } = useTranslation();
  const sorted = [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (sorted.length === 0) {
    return (
      <div className="py-8 text-center text-bodytext border rounded-md border-ld">
        {t('common.table.noData')}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border rounded-md border-ld">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-ld">
            <th className="text-base text-ld font-semibold text-left px-4 py-3">
              {t('patientBalance.table.date')}
            </th>
            <th className="text-base text-ld font-semibold text-left px-4 py-3">
              {t('patientBalance.table.type')}
            </th>
            <th className="text-base text-ld font-semibold text-left px-4 py-3">
              {t('patientBalance.table.amount')}
            </th>
            <th className="text-base text-ld font-semibold text-left px-4 py-3">
              {t('patientBalance.table.paymentMethod')}
            </th>
            <th className="text-base text-ld font-semibold text-left px-4 py-3">
              {t('patientBalance.table.balanceAfter')}
            </th>
            <th className="text-base text-ld font-semibold text-left px-4 py-3">
              {t('patientBalance.table.reason')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border dark:divide-darkborder">
          {sorted.map((row) => (
            <tr key={row.id}>
              <td className="py-3 px-4 whitespace-nowrap text-bodytext">
                {format(new Date(row.createdAt), 'PPP p')}
              </td>
              <td className="py-3 px-4">
                <Badge variant={row.type === 'income' ? 'lightSuccess' : 'lightWarning'}>
                  {t(typeKeys[row.type])}
                </Badge>
              </td>
              <td className={`py-3 px-4 ${row.type === 'withdrawal' ? 'text-error' : ''}`}>
                {row.type === 'withdrawal' ? '-' : ''}{row.amount}
              </td>
              <td className="py-3 px-4 text-bodytext">{t(paymentKeys[row.paymentMethod])}</td>
              <td className={`py-3 px-4 ${row.balanceAfter < 0 ? 'text-error' : ''}`}>
                {row.balanceAfter}
              </td>
              <td className="py-3 px-4 text-bodytext max-w-[120px] truncate">
                {row.reason ?? '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
