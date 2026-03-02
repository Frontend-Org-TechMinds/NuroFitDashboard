import { useMemo, useState } from 'react';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';
import type { Complaint } from 'src/types/complaint';
import { useConfirmDelete } from 'src/hooks/useConfirmDelete';

const columnHelper = createColumnHelper<Complaint>();

const sourceLabels: Record<Complaint['source'], string> = {
  patient: 'complaints.list.sourcePatient',
  staff: 'complaints.list.sourceStaff',
  doctor: 'complaints.list.sourceDoctor',
};
const statusLabels: Record<Complaint['status'], string> = {
  open: 'complaints.list.statusOpen',
  in_progress: 'complaints.list.statusInProgress',
  resolved: 'complaints.list.statusResolved',
  closed: 'complaints.list.statusClosed',
};
const priorityLabels: Record<NonNullable<Complaint['priority']>, string> = {
  low: 'complaints.form.priority.low',
  medium: 'complaints.form.priority.medium',
  high: 'complaints.form.priority.high',
};

interface ComplaintsTableProps {
  complaints: Complaint[];
  sourceFilter: 'all' | Complaint['source'];
  onSourceFilterChange: (v: 'all' | Complaint['source']) => void;
  statusFilter: 'all' | Complaint['status'];
  onStatusFilterChange: (v: 'all' | Complaint['status']) => void;
  globalFilter: string;
  onGlobalFilterChange: (v: string) => void;
  onUpdateStatus: (id: string, status: Complaint['status']) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function ComplaintsTable({
  complaints,
  sourceFilter,
  onSourceFilterChange,
  statusFilter,
  onStatusFilterChange,
  globalFilter,
  onGlobalFilterChange,
  onUpdateStatus,
  onDelete,
}: ComplaintsTableProps) {
  const { t } = useTranslation();
  const { confirmDelete, ConfirmDialog } = useConfirmDelete();
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<{
    id: string;
    status: Complaint['status'];
  } | null>(null);
  const [dialogStatus, setDialogStatus] = useState<Complaint['status']>('open');
  const [statusSaving, setStatusSaving] = useState(false);

  const openStatusDialog = (complaint: Complaint) => {
    setSelectedComplaint({ id: complaint.id, status: complaint.status });
    setDialogStatus(complaint.status);
    setStatusDialogOpen(true);
  };

  const handleStatusSave = async () => {
    if (!selectedComplaint) return;
    setStatusSaving(true);
    try {
      await onUpdateStatus(selectedComplaint.id, dialogStatus);
      setStatusDialogOpen(false);
      setSelectedComplaint(null);
    } finally {
      setStatusSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const ok = await confirmDelete({
      title: t('common.confirmDelete.title'),
      message: t('common.confirmDelete.message'),
    });
    if (!ok) return;
    await onDelete(id);
  };

  const filteredData = useMemo(() => {
    let list = complaints;
    if (sourceFilter !== 'all') list = list.filter((c) => c.source === sourceFilter);
    if (statusFilter !== 'all') list = list.filter((c) => c.status === statusFilter);
    return list;
  }, [complaints, sourceFilter, statusFilter]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('source', {
        header: () => <span>{t('complaints.table.source')}</span>,
        cell: (info) => (
          <Badge variant="secondary">{t(sourceLabels[info.getValue()])}</Badge>
        ),
      }),
      columnHelper.accessor('authorName', {
        header: () => <span>{t('complaints.table.author')}</span>,
        cell: (info) => <span className="font-medium">{info.getValue()}</span>,
      }),
      // columnHelper.accessor('subject', {
      //   header: () => <span>{t('complaints.table.subject')}</span>,
      //   cell: (info) => (
      //     <span className="max-w-[200px] truncate block text-bodytext">
      //       {info.getValue()}
      //     </span>
      //   ),
      // }),
      columnHelper.accessor('status', {
        header: () => <span>{t('complaints.table.status')}</span>,
        cell: (info) => (
          <Badge
            variant={
              info.getValue() === 'resolved' || info.getValue() === 'closed'
                ? 'lightSuccess'
                : info.getValue() === 'in_progress'
                  ? 'lightWarning'
                  : 'default'
            }
          >
            {t(statusLabels[info.getValue()])}
          </Badge>
        ),
      }),
      columnHelper.accessor('priority', {
        header: () => <span>{t('complaints.table.priority')}</span>,
        cell: (info) => {
          const p = info.getValue();
          if (!p) return '—';
          return t(priorityLabels[p]);
        },
      }),
      columnHelper.display({
        id: 'actions',
        header: () => <span className="text-right">{t('complaints.table.actions')}</span>,
        cell: (info) => (
          <div className="flex justify-end gap-2 flex-wrap">
            <Button variant="outline" size="sm" asChild>
              <Link to={`/admin/complaints/${info.row.original.id}`}>
                <Icon icon="solar:eye-line-duotone" />
                {t('common.actions.view')}
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => openStatusDialog(info.row.original)}
              title={t('complaints.table.updateStatus')}
            >
              <Icon icon="solar:refresh-line-duotone" />
              {t('complaints.table.updateStatus')}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to={`/admin/complaints/${info.row.original.id}/edit`}>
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
    [t, handleDelete]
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

      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t('complaints.updateStatus.title')}</DialogTitle>
            <DialogDescription>{t('complaints.updateStatus.description')}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">{t('complaints.form.status.label')}</label>
              <Select
                value={dialogStatus}
                onValueChange={(v) => setDialogStatus(v as Complaint['status'])}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t('complaints.form.status.placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">{t('complaints.list.statusOpen')}</SelectItem>
                  <SelectItem value="in_progress">{t('complaints.list.statusInProgress')}</SelectItem>
                  <SelectItem value="resolved">{t('complaints.list.statusResolved')}</SelectItem>
                  <SelectItem value="closed">{t('complaints.list.statusClosed')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStatusDialogOpen(false)} disabled={statusSaving}>
              {t('common.actions.cancel')}
            </Button>
            <Button onClick={handleStatusSave} disabled={statusSaving}>
              {statusSaving ? t('common.actions.saving') : t('complaints.updateStatus.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
