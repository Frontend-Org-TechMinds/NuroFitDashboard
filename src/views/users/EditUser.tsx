import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';
import type { Role, User } from 'src/types/admin';
import type { RolesApiResponse, UsersApiResponse, UserFormValues } from './types';
import { UserForm } from './UserForm';
import { mockUsersRes } from './mockData';
import { mockRoles } from 'src/views/roles/mockData';

export default function EditUser() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UserFormValues>({
    id: '',
    displayName: '',
    email: '',
    phoneNumber: '',
    password: '',
    roleId: 'admin',
    status: 'active',
  });
  const [isSaving, setIsSaving] = useState(false);

  const { data: rolesRes } = useSWR<RolesApiResponse>('/api/admin/roles', getFetcher);
  const { data: usersRes, mutate: mutateUsers } = useSWR<UsersApiResponse | null>(
    id ? '/api/admin/users' : null,
    getFetcher
  );

  const roles = rolesRes?.data ?? mockRoles;
  const users = usersRes?.data ?? mockUsersRes.data;
  const user = users.find((u: User) => u.id === id);

  useEffect(() => {
    if (user) {
      setFormData({
        id: user.id,
        displayName: user.displayName ?? '',
        email: user.email ?? '',
        phoneNumber: user.phoneNumber ?? '',
        password: '',
        roleId: String(user.roleId ?? 'admin'),
        status: user.status ?? 'active',
      });
    }
  }, [user]);

  const handleSubmit = async (data: UserFormValues) => {
    if (!id || !data.displayName.trim() || !data.email.trim() || !data.roleId) return;

    setIsSaving(true);
    try {
      await putFetcher(`/api/admin/users/${id}`, {
        displayName: data.displayName.trim(),
        email: data.email.trim(),
        phoneNumber: data.phoneNumber.trim(),
        password: data.password.trim() || undefined,
        roleId: data.roleId,
        status: data.status,
      });
      await mutateUsers();
      navigate('/admin/users');
    } finally {
      setIsSaving(false);
    }
  };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('users.list.title'), to: '/admin/users' },
    { title: t('users.edit.title') },
  ];

  if (id && users.length > 0 && !user) {
    return (
      <>
        <BreadcrumbComp title={t('users.edit.title')} items={BCrumb} />
        <TitleCard title={t('users.edit.notFound')}>
          <p className="text-ld">{t('users.edit.notFoundMessage', { id })}</p>
          <Button variant="outline" onClick={() => navigate('/admin/users')} className="mt-2">
            {t('users.edit.backToUsers')}
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('users.edit.title')} items={BCrumb} />
      <TitleCard title={t('users.edit.title')}>
        <UserForm
          defaultValues={formData}
          roles={roles}
          isEdit={true}
          isSaving={isSaving}
          onCancel={() => navigate('/admin/users')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}
