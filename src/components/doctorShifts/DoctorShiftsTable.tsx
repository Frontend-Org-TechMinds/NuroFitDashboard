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
import type { DoctorShift } from 'src/types/doctorShifts';
import type { EmergencyDoctor } from 'src/types/doctorShifts';
import { format, parseISO } from 'date-fns';

const columnHelper = createColumnHelper<DoctorShift & { doctorName: string }>();

interface DoctorShiftsTableProps {
  shifts: DoctorShift[];
  doctors: EmergencyDoctor[];
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  dateFrom?: string;
  dateTo?: string;
}

export function DoctorShiftsTable({
  shifts,
  doctors,
  globalFilter,
  onGlobalFilterChange,
  dateFrom,
  dateTo,
}: DoctorShiftsTableProps) {
  const { t } = useTranslation();

  const rows = useMemo(() => {
    const getDoctorName = (doctorId: string) =>
      doctors.find((d) => d.id === doctorId)?.name ?? doctorId;
    let list = shifts.map((s) => ({
      ...s,
      doctorName: getDoctorName(s.doctorId),
    }));
    if (dateFrom) {
      list = list.filter((s) => s.date >= dateFrom);
    }
    if (dateTo) {
      list = list.filter((s) => s.date <= dateTo);
    }
    return list.sort((a, b) => b.date.localeCompare(a.date));
  }, [shifts, doctors, dateFrom, dateTo]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('date', {
        header: () => t('doctorShifts.table.date'),
        cell: (info) => format(parseISO(info.getValue()), 'PPP'),
      }),
      columnHelper.accessor('doctorName', {
        header: () => t('doctorShifts.table.doctor'),
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('shiftCount', {
        header: () => t('doctorShifts.table.shiftCount'),
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('valuePerShift', {
        header: () => t('doctorShifts.table.valuePerShift'),
        cell: (info) => info.getValue().toLocaleString(),
      }),
      columnHelper.accessor('total', {
        header: () => t('doctorShifts.table.total'),
        cell: (info) => info.getValue().toLocaleString(),
      }),
      columnHelper.accessor('notes', {
        header: () => t('doctorShifts.table.notes'),
        cell: (info) => info.getValue() ?? '—',
      }),
    ],
    [t]
  );

  const table = useReactTable({
    data: rows,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: (updater) => {
      const next = typeof updater === 'function' ? updater(globalFilter) : updater;
      onGlobalFilterChange(next);
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const grandTotal = useMemo(
    () => rows.reduce((sum, r) => sum + r.total, 0),
    [rows]
  );

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center gap-4 flex-wrap">
        <Input
          placeholder={t('doctorShifts.list.searchPlaceholder')}
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="max-w-xs h-9"
        />
      </div>
      <div className="overflow-x-auto border rounded-md border-ld">
        <table className="min-w-full text-sm">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="border-b border-ld bg-muted/30">
                {hg.headers.map((h) => (
                  <th key={h.id} className="text-left font-semibold px-4 py-3">
                    {flexRender(h.column.columnDef.header, h.getContext())}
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
                    <td key={cell.id} className="py-2 px-4">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {rows.length > 0 && (
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="text-bodytext font-medium">
            {t('doctorShifts.list.grandTotal')}: {grandTotal.toLocaleString()}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => table.firstPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <IconChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <IconChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-bodytext">
              {t('common.table.page')} {table.getState().pagination.pageIndex + 1} {t('common.table.of')}{' '}
              {table.getPageCount()}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <IconChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => table.lastPage()}
              disabled={!table.getCanNextPage()}
            >
              <IconChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
