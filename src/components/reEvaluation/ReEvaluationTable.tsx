import { useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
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
import type { ReEvaluationAppointment } from 'src/types/reEvaluation';
import { useConfirmDelete } from 'src/hooks/useConfirmDelete';
import { format } from 'date-fns';

const columnHelper = createColumnHelper<ReEvaluationAppointment>();

const typeLabels: Record<ReEvaluationAppointment['patientType'], string> = {
  external: 'reEvaluation.list.typeExternal',
  internal: 'reEvaluation.list.typeInternal',
};
const statusLabels: Record<ReEvaluationAppointment['status'], string> = {
  scheduled: 'reEvaluation.list.statusScheduled',
  completed: 'reEvaluation.list.statusCompleted',
  cancelled: 'reEvaluation.list.statusCancelled',
};

interface ReEvaluationTableProps {
  appointments: ReEvaluationAppointment[];
  patients: Patient[];
  typeFilter: 'all' | ReEvaluationAppointment['patientType'];
  onTypeFilterChange: (v: 'all' | ReEvaluationAppointment['patientType']) => void;
  statusFilter: 'all' | ReEvaluationAppointment['status'];
  onStatusFilterChange: (v: 'all' | ReEvaluationAppointment['status']) => void;
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  onDelete: (id: string) => Promise<void>;
}

export function ReEvaluationTable({
  appointments,
  patients,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  globalFilter,
  onGlobalFilterChange,
  onDelete,
}: ReEvaluationTableProps) {
  const { t } = useTranslation();
  const { confirmDelete, ConfirmDialog } = useConfirmDelete();

  const handleDelete = async (id: string) => {
    const ok = await confirmDelete({
      title: t('common.confirmDelete.title'),
      message: t('common.confirmDelete.message'),
    });
    if (!ok) return;
    await onDelete(id);
  };

  const filteredData = useMemo(() => {
    let list = appointments;
    if (typeFilter !== 'all') list = list.filter((r) => r.patientType === typeFilter);
    if (statusFilter !== 'all') list = list.filter((r) => r.status === statusFilter);
    return list;
  }, [appointments, typeFilter, statusFilter]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('patientId', {
        header: () => <span>{t('reEvaluation.table.patient')}</span>,
        cell: (info) => {
          const p = patients.find((x) => x.id === info.getValue());
          return <span className="font-medium">{p ? p.name : info.getValue()}</span>;
        },
      }),
      columnHelper.accessor('patientType', {
        header: () => <span>{t('reEvaluation.table.patientType')}</span>,
        cell: (info) => (
          <Badge variant="secondary">{t(typeLabels[info.getValue()])}</Badge>
        ),
      }),
      columnHelper.accessor('reEvaluationAt', {
        header: () => <span>{t('reEvaluation.table.reEvaluationAt')}</span>,
        cell: (info) => {
          try {
            const d = new Date(info.getValue());
            return isNaN(d.getTime()) ? info.getValue() : format(d, 'PPP p');
          } catch {
            return info.getValue();
          }
        },
      }),
      columnHelper.accessor('status', {
        header: () => <span>{t('reEvaluation.table.status')}</span>,
        cell: (info) => {
          const s = info.getValue();
          return (
            <Badge
              variant={
                s === 'completed' ? 'lightSuccess' : s === 'cancelled' ? 'destructive' : 'lightWarning'
              }
            >
              {t(statusLabels[s])}
            </Badge>
          );
        },
      }),
      columnHelper.display({
        id: 'actions',
        header: () => <span className="text-right">{t('reEvaluation.table.actions')}</span>,
        cell: (info) => (
          <div className="flex justify-end gap-2 flex-wrap">
            <Button variant="outline" size="sm" asChild>
              <Link to={`/reception/re-evaluation/${info.row.original.id}/edit`}>
                <Icon icon="solar:pen-new-square-line-duotone" />
                {t('common.actions.edit')}
              </Link>
            </Button>
            <Button
              variant="outlineerror"
              size="sm"
              onClick={() => handleDelete(String(info.row.original.id))}
            >
              <Icon icon="solar:trash-bin-minimalistic-line-duotone" />
              {t('common.actions.delete')}
            </Button>
          </div>
        ),
      }),
    ],
    [t, patients, handleDelete]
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
    <>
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
      </div>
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
      <ConfirmDialog />
    </>
  );
}
