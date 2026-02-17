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
import type { CustodyEntry } from 'src/types/custody';
import { format } from 'date-fns';

const columnHelper = createColumnHelper<CustodyEntry>();

const typeLabels: Record<CustodyEntry['type'], string> = {
  deposit: 'custody.list.typeDeposit',
  withdrawal: 'custody.list.typeWithdrawal',
};

/** Format date to YYYY-MM-DD for grouping */
function toDateKey(iso: string): string {
  try {
    const d = new Date(iso);
    return isNaN(d.getTime()) ? '' : format(d, 'yyyy-MM-dd');
  } catch {
    return '';
  }
}

interface CustodyTableProps {
  entries: CustodyEntry[];
  typeFilter: 'all' | CustodyEntry['type'];
  onTypeFilterChange: (v: 'all' | CustodyEntry['type']) => void;
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
}

export function CustodyTable({
  entries,
  typeFilter,
  onTypeFilterChange,
  globalFilter,
  onGlobalFilterChange,
}: CustodyTableProps) {
  const { t } = useTranslation();

  const filteredData = useMemo(() => {
    if (typeFilter === 'all') return entries;
    return entries.filter((e) => e.type === typeFilter);
  }, [entries, typeFilter]);

  const dailyTotals = useMemo(() => {
    const byDay: Record<string, { deposits: number; withdrawals: number }> = {};
    filteredData.forEach((e) => {
      const key = toDateKey(e.createdAt);
      if (!key) return;
      if (!byDay[key]) byDay[key] = { deposits: 0, withdrawals: 0 };
      if (e.type === 'deposit') byDay[key].deposits += e.amount;
      else byDay[key].withdrawals += e.amount;
    });
    return Object.entries(byDay)
      .map(([date, totals]) => ({
        date,
        ...totals,
        net: totals.deposits - totals.withdrawals,
      }))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [filteredData]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('type', {
        header: () => <span>{t('custody.table.type')}</span>,
        cell: (info) => (
          <Badge
            variant={info.getValue() === 'deposit' ? 'lightSuccess' : 'lightWarning'}
          >
            {t(typeLabels[info.getValue()])}
          </Badge>
        ),
      }),
      columnHelper.accessor('amount', {
        header: () => <span>{t('custody.table.amount')}</span>,
        cell: (info) => (
          <span className={info.row.original.type === 'withdrawal' ? 'text-error' : ''}>
            {info.row.original.type === 'withdrawal' ? '-' : ''}
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('purpose', {
        header: () => <span>{t('custody.table.purpose')}</span>,
        cell: (info) => (
          <span className="max-w-[180px] truncate block text-bodytext">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('recipient', {
        header: () => <span>{t('custody.table.recipient')}</span>,
        cell: (info) => info.getValue() ?? '—',
      }),
      columnHelper.accessor('createdAt', {
        header: () => <span>{t('custody.table.date')}</span>,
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
    [t]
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
    <div className="space-y-4">
      {dailyTotals.length > 0 && (
        <div className="rounded-md border border-ld p-4 bg-muted/30">
          <h4 className="text-sm font-semibold mb-3">{t('custody.list.dailyTotals')}</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-ld">
                  <th className="text-left py-2 px-2 font-medium">{t('custody.table.date')}</th>
                  <th className="text-left py-2 px-2 font-medium">{t('custody.list.depositsTotal')}</th>
                  <th className="text-left py-2 px-2 font-medium">{t('custody.list.withdrawalsTotal')}</th>
                  <th className="text-left py-2 px-2 font-medium">{t('custody.list.netTotal')}</th>
                </tr>
              </thead>
              <tbody>
                {dailyTotals.slice(0, 7).map((row) => (
                  <tr key={row.date} className="border-b border-ld/50">
                    <td className="py-2 px-2">{format(new Date(row.date + 'T12:00:00'), 'PPP')}</td>
                    <td className="py-2 px-2 text-success">{row.deposits}</td>
                    <td className="py-2 px-2 text-error">{row.withdrawals}</td>
                    <td className="py-2 px-2 font-medium">{row.net}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="overflow-x-auto border rounded-md border-ld">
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
    </div>
  );
}
