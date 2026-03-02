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
import { Badge } from 'src/components/ui/badge';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'src/components/ui/select';

import { deleteFetcher, getFetcher, patchFetcher } from 'src/api/globalFetcher';
import type { User } from 'src/types/admin';
import type { RolesApiResponse, UsersApiResponse } from './types';
import { useConfirmDelete } from 'src/hooks/useConfirmDelete';
import { UserViewDialog } from 'src/components/users/UserViewDialog';
import { mockUsersRes, mockRoleNames } from './mockData';
import { t } from 'i18next';

const columnHelper = createColumnHelper<User>();

const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },  
    { title: t('users.list.title')},
];

export default function UsersList() {
  const { t } = useTranslation();
  const [globalFilter, setGlobalFilter] = useState('');
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const { confirmDelete, ConfirmDialog } = useConfirmDelete();

  const {
    data: usersRes,
    isLoading: isUsersLoading,
    error: usersError,
    mutate: mutateUsers,
  } = useSWR<UsersApiResponse>('/api/admin/users', getFetcher);

  const { data: rolesRes } = useSWR<RolesApiResponse>('/api/admin/roles', getFetcher);

  const roles = rolesRes?.data ?? [];
  const users = usersRes?.data ?? mockUsersRes.data;

  const roleNameById = useMemo(() => {
    const map = new Map<string, string>();
    roles.forEach((r) => map.set(String(r.id), r.name));
    if (roles.length === 0) {
      Object.entries(mockRoleNames).forEach(([id, name]) => map.set(id, name));
    }
    return map;
  }, [roles]);

  const deleteUser = async (id: string) => {
    const ok = await confirmDelete({
      title: t('common.confirmDelete.title'),
      message: t('common.confirmDelete.message'),
    });
    if (!ok) return;
    await deleteFetcher(`/api/admin/users/${id}`, {});
    await mutateUsers();
  };

  const toggleBlock = async (user: User) => {
    const nextStatus = user.status === 'blocked' ? 'active' : 'blocked';
    await patchFetcher(`/api/admin/users/${user.id}/block`, { status: nextStatus });
    await mutateUsers();
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('displayName', {
        header: () => <span>{t('users.table.name')}</span>,
        cell: (info) => <span className="font-medium">{info.getValue()}</span>,
      }),
      columnHelper.accessor('email', {
        header: () => <span>{t('users.table.email')}</span>,
        cell: (info) => <span>{info.getValue()}</span>,
      }),
      columnHelper.accessor('roleId', {
        header: () => <span>{t('users.table.role')}</span>,
        cell: (info) => (
          <span>{roleNameById.get(String(info.getValue())) ?? String(info.getValue())}</span>
        ),
      }),
      columnHelper.accessor('status', {
        header: () => <span>{t('users.table.status')}</span>,
        cell: (info) => {
          const status = info.getValue();
          return status === 'blocked' ? (
            <Badge className="bg-lighterror text-error">{t('users.form.status.blocked')}</Badge>
          ) : (
            <Badge className="bg-lightsuccess text-success">{t('users.form.status.active')}</Badge>
          );
        },
      }),
      columnHelper.display({
        id: 'actions',
        header: () => <span className="text-right">{t('users.table.actions')}</span>,
        cell: (info) => (
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setViewUser(info.row.original);
                setViewDialogOpen(true);
              }}
            >
              <Icon icon="solar:eye-line-duotone" />
              {t('common.actions.view')}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to={`/admin/users/edit/${info.row.original.id}`}>
                <Icon icon="solar:pen-new-square-line-duotone" />
                {t('common.actions.edit')}
              </Link>
            </Button>
            <Button
              variant="outlinewarning"
              size="sm"
              onClick={() => toggleBlock(info.row.original)}
            >
              {info.row.original.status === 'blocked' ? (
                <>
                  <Icon icon="solar:lock-keyhole-unlocked-line-duotone" />
                  {t('common.actions.unblock')}
                </>
              ) : (
                <>
                  <Icon icon="solar:lock-keyhole-line-duotone" />
                  {t('common.actions.block')}
                </>
              )}
            </Button>
            <Button
              variant="outlineerror"
              size="sm"
              onClick={() => deleteUser(info.row.original.id)}
            >
              <Icon icon="solar:trash-bin-minimalistic-line-duotone" />
              {t('common.actions.delete')}
            </Button>
          </div>
        ),
      }),
    ],
    [t, roleNameById, deleteUser, toggleBlock]
  );

  const table = useReactTable({
    data: users,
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
      t('users.table.name'),
      t('users.table.email'),
      t('users.table.role'),
      t('users.table.status'),
    ];
    const rows = users.map((user) => [
      user.displayName,
      user.email,
      roleNameById.get(String(user.roleId)) ?? String(user.roleId),
      user.status,
    ]);

    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'users.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <BreadcrumbComp title={t('users.list.title')} items={BCrumb} />
      <TitleCard title={t('users.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div className="flex items-center gap-2 w-full md:max-w-md">
              <Input
                placeholder={t('users.list.searchPlaceholder')}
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
              <Link to="/admin/users/add">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('users.list.addUser')}
              </Link>
            </Button>
          </div>

          {usersError && (
            <div className="p-4 border border-ld rounded-md text-error">
              {usersError.message}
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
                  {isUsersLoading ? (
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
      <UserViewDialog
        user={viewUser}
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
        roleName={viewUser ? roleNameById.get(String(viewUser.roleId)) ?? String(viewUser.roleId) : ''}
      />
      <ConfirmDialog />
    </>
  );
}
