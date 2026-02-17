import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';
import type { RolesApiResponse, UserFormValues } from './types';
import { UserForm } from './UserForm';

export default function AddUser() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  const { data: rolesRes } = useSWR<RolesApiResponse>('/api/admin/roles', getFetcher);
  const roles = rolesRes?.data ?? [];

  const EMPTY_FORM: UserFormValues = {
    id: '',
    displayName: '',
    email: '',
    phoneNumber: '',
    password: '',
    roleId: 'admin',
    status: 'active',
  };

  const handleSubmit = async (data: UserFormValues) => {
    if (!data.displayName.trim() || !data.email.trim() || !data.roleId) return;

    setIsSaving(true);
    try {
      await postFetcher('/api/admin/users', {
        displayName: data.displayName.trim(),
        email: data.email.trim(),
        phoneNumber: data.phoneNumber.trim(),
        password: data.password.trim() || undefined,
        roleId: data.roleId,
        status: data.status,
      });
      navigate('/admin/users');
    } finally {
      setIsSaving(false);
    }
  };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('users.list.title'), to: '/admin/users' },
    { title: t('users.add.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('users.add.title')} items={BCrumb} />
      <TitleCard title={t('users.add.title')}>
        <UserForm
          defaultValues={EMPTY_FORM}
          roles={roles}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/admin/users')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}
