import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper,
} from '@tanstack/react-table';
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from '@tabler/icons-react';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'src/components/ui/select';
import { Badge } from 'src/components/ui/badge';
import type { Patient } from 'src/types/patient';
import type { DailyRevenueEntry } from 'src/types/dailyRevenue';
import { format } from 'date-fns';

const columnHelper = createColumnHelper<DailyRevenueEntry>();

const typeLabels: Record<DailyRevenueEntry['type'], string> = {
  income: 'dailyRevenue.list.typeIncome',
  withdrawal: 'dailyRevenue.list.typeWithdrawal',
};
const paymentLabels: Record<DailyRevenueEntry['paymentMethod'], string> = {
  cash: 'dailyRevenue.list.paymentCash',
  card: 'dailyRevenue.list.paymentCard',
  transfer: 'dailyRevenue.list.paymentTransfer',
  other: 'dailyRevenue.list.paymentOther',
};

interface DailyRevenueTableProps {
  entries: DailyRevenueEntry[];
  patients: Patient[];
  typeFilter: 'all' | DailyRevenueEntry['type'];
  onTypeFilterChange: (v: 'all' | DailyRevenueEntry['type']) => void;
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
}

export function DailyRevenueTable({
  entries,
  patients,
  typeFilter,
  onTypeFilterChange,
  globalFilter,
  onGlobalFilterChange,
}: DailyRevenueTableProps) {
  const { t } = useTranslation();

  const filteredData = useMemo(() => {
    if (typeFilter === 'all') return entries;
    return entries.filter((e) => e.type === typeFilter);
  }, [entries, typeFilter]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('type', {
        header: () => <span>{t('dailyRevenue.table.type')}</span>,
        cell: (info) => (
          <Badge
            variant={info.getValue() === 'income' ? 'lightSuccess' : 'lightWarning'}
          >
            {t(typeLabels[info.getValue()])}
          </Badge>
        ),
      }),
      columnHelper.accessor('patientId', {
        header: () => <span>{t('dailyRevenue.table.patient')}</span>,
        cell: (info) => {
          const p = patients.find((x) => x.id === info.getValue());
          return <span className="font-medium">{p ? p.name : info.getValue()}</span>;
        },
      }),
      columnHelper.accessor('amount', {
        header: () => <span>{t('dailyRevenue.table.amount')}</span>,
        cell: (info) => (
          <span className={info.row.original.type === 'withdrawal' ? 'text-error' : ''}>
            {info.row.original.type === 'withdrawal' ? '-' : ''}
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('paymentMethod', {
        header: () => <span>{t('dailyRevenue.table.paymentMethod')}</span>,
        cell: (info) => t(paymentLabels[info.getValue()]),
      }),
      columnHelper.accessor('balanceAfter', {
        header: () => <span>{t('dailyRevenue.table.balanceAfter')}</span>,
        cell: (info) => (
          <span className={info.getValue() < 0 ? 'text-error' : ''}>
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('reason', {
        header: () => <span>{t('dailyRevenue.table.reason')}</span>,
        cell: (info) => info.getValue() ?? '—',
      }),
      columnHelper.accessor('createdAt', {
        header: () => <span>{t('dailyRevenue.table.date')}</span>,
        cell: (info) => {
          try {
            const d = new Date(info.getValue());
            return isNaN(d.getTime()) ? info.getValue() : format(d, 'PPP p');
          } catch {
            return info.getValue();
          }
        },
      }),
    ],
    [t, patients]
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { globalFilter },
    onGlobalFilterChange,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="text-base text-ld font-semibold text-left border-b border-ld px-4 py-3"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-border dark:divide-darkborder">
          {table.getRowModel().rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-bodytext">
                {t('common.table.noData')}
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="whitespace-nowrap py-3 px-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="sm:flex gap-2 p-3 items-center justify-between border-t border-ld">
        <div className="flex items-center gap-2">
          <span className="text-gray-700 dark:text-white">
            {table.getPrePaginationRowModel().rows.length} {t('common.table.rows')}
          </span>
        </div>
        <div className="sm:flex items-center gap-2 sm:mt-0 mt-3">
          <div className="sm:flex items-center gap-2">
            <span className="text-gray-700 pe-1 dark:text-white">{t('common.table.page')}</span>
            <span className="font-semibold dark:text-bodytext">
              {table.getState().pagination.pageIndex + 1} {t('common.table.of')}{' '}
              {table.getPageCount()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            | {t('common.table.goToPage')}:
            <Input
              type="number"
              min={1}
              max={table.getPageCount()}
              defaultValue={table.getState().pagination.pageIndex + 1}
              onChange={(e) => {
                const page = e.target.value ? Number(e.target.value) - 1 : 0;
                table.setPageIndex(page);
              }}
              className="w-16"
            />
          </div>
          <Select
            value={String(table.getState().pagination.pageSize)}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger className="w-16 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 15, 20, 25].map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex gap-2 sm:mt-0 mt-3">
            <Button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className="bg-lightgray dark:bg-dark hover:bg-lightprimary dark:hover:bg-lightprimary disabled:opacity-50"
            >
              <IconChevronsLeft className="text-ld" size={20} />
            </Button>
            <Button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="bg-lightgray dark:bg-dark hover:bg-lightprimary dark:hover:bg-lightprimary disabled:opacity-50"
            >
              <IconChevronLeft className="text-ld" size={20} />
            </Button>
            <Button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="bg-lightgray dark:bg-dark hover:bg-lightprimary dark:hover:bg-lightprimary disabled:opacity-50"
            >
              <IconChevronRight className="text-ld" size={20} />
            </Button>
            <Button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className="bg-lightgray dark:bg-dark hover:bg-lightprimary dark:hover:bg-lightprimary disabled:opacity-50"
            >
              <IconChevronsRight className="text-ld" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
