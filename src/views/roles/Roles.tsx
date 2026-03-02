import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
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

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'src/components/ui/select';

import { deleteFetcher, getFetcher } from 'src/api/globalFetcher';
import type { Role } from 'src/types/admin';
import type { RolesApiResponse } from './types';
import { useConfirmDelete } from 'src/hooks/useConfirmDelete';
import { mockRolesRes } from './mockData';
import { t } from 'i18next';

const columnHelper = createColumnHelper<Role>();

const BCrumb = [
  { to: '/', title: t('home') },
  { title: t('admin') },
  { title: t('roles.list.title' )}
];

export default function RolesList() {
  const { t } = useTranslation();
  const [globalFilter, setGlobalFilter] = useState('');
  const { confirmDelete, ConfirmDialog } = useConfirmDelete();

  const {
    data: rolesRes,
    isLoading,
    error,
    mutate,
  } = useSWR<RolesApiResponse>('/api/admin/roles', getFetcher);

  const roles = rolesRes?.data ?? mockRolesRes.data;

  const deleteRole = async (id: string) => {
    const ok = await confirmDelete({
      title: t('common.confirmDelete.title'),
      message: t('common.confirmDelete.message'),
    });
    if (!ok) return;
    await deleteFetcher(`/api/admin/roles/${id}`, {});
    await mutate();
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: () => <span>{t('roles.table.name')}</span>,
        cell: (info) => <span className="font-medium">{info.getValue()}</span>,
      }),
      columnHelper.accessor('description', {
        header: () => <span>{t('roles.table.description')}</span>,
        cell: (info) => (
          <span className="text-bodytext">{info.getValue() ?? '—'}</span>
        ),
      }),
      columnHelper.accessor('permissionKeys', {
        header: () => <span>{t('roles.table.permissions')}</span>,
        cell: (info) => {
          const count = info.getValue()?.length ?? 0;
          return <span>{count} {count === 1 ? 'permission' : 'permissions'}</span>;
        },
      }),
      columnHelper.display({
        id: 'actions',
        header: () => <span className="text-right">{t('roles.table.actions')}</span>,
        cell: (info) => (
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to={`/admin/roles/edit/${info.row.original.id}`}>
                <Icon icon="solar:eye-line-duotone" />
                {t('common.actions.view')}
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to={`/admin/roles/edit/${info.row.original.id}`}>
                <Icon icon="solar:pen-new-square-line-duotone" />
                {t('common.actions.edit')}
              </Link>
            </Button>
            <Button
              variant="outlineerror"
              size="sm"
              onClick={() => deleteRole(String(info.row.original.id))}
            >
              <Icon icon="solar:trash-bin-minimalistic-line-duotone" />
              {t('common.actions.delete')}
            </Button>
          </div>
        ),
      }),
    ],
    [t, deleteRole]
  );

  const table = useReactTable({
    data: roles,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  const handleDownload = () => {
    const headers = [
      t('roles.table.name'),
      t('roles.table.description'),
      t('roles.table.permissions'),
    ];
    const rows = roles.map((role) => [
      role.name,
      role.description ?? '',
      String(role.permissionKeys?.length ?? 0),
    ]);

    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'roles.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <BreadcrumbComp title={t('roles.list.title')} items={BCrumb} />
      <TitleCard title={t('roles.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div className="flex items-center gap-2 w-full md:max-w-md">
              <Input
                placeholder={t('roles.list.searchPlaceholder')}
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
              />
              {globalFilter && (
                <Button variant="outline" onClick={() => setGlobalFilter('')}>
                  {t('common.actions.clear')}
                </Button>
              )}
            </div>

            <Button asChild>
              <Link to="/admin/roles/add">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('roles.list.addRole')}
              </Link>
            </Button>
          </div>

          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {error.message}
            </div>
          )}

          <div className="text-bodytext border rounded-md border-ld overflow-hidden">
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
                  {isLoading ? (
                    <tr>
                      <td colSpan={columns.length} className="py-8 text-center text-bodytext">
                        {t('common.table.loading')}
                      </td>
                    </tr>
                  ) : table.getRowModel().rows.length === 0 ? (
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
            <div className="sm:flex gap-2 p-3 items-center justify-between">
              <div className="flex items-center gap-2">
                <h1 className="text-gray-700 dark:text-white">
                  {table.getPrePaginationRowModel().rows.length} {t('common.table.rows')}
                </h1>
              </div>
              <div className="sm:flex items-center gap-2 sm:mt-0 mt-3">
                <div className="sm:flex items-center gap-2">
                  <div className="flex">
                    <h2 className="text-gray-700 pe-1 dark:text-white">{t('common.table.page')}</h2>
                    <h2 className="font-semibold dark:text-bodytext">
                      {table.getState().pagination.pageIndex + 1} {t('common.table.of')}{' '}
                      {table.getPageCount()}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    | {t('common.table.goToPage')}:
                    <Input
                      type="number"
                      min="1"
                      max={table.getPageCount()}
                      defaultValue={table.getState().pagination.pageIndex + 1}
                      onChange={(e) => {
                        const page = e.target.value ? Number(e.target.value) - 1 : 0;
                        table.setPageIndex(page);
                      }}
                      className="w-16"
                    />
                  </div>
                  <div className="select-md sm:mt-0 mt-3">
                    <Select
                      value={String(table.getState().pagination.pageSize)}
                      onValueChange={(value: any) => table.setPageSize(Number(value))}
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
                  </div>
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
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" onClick={handleDownload}>
            <Icon icon="solar:download-line-duotone" />
            Download CSV
          </Button>
        </div>
      </TitleCard>
      <ConfirmDialog />
    </>
  );
}
