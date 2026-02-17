import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';
import type { PermissionsApiResponse, RoleFormValues } from './types';
import { RoleForm } from './RoleForm';

export default function AddRole() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  const { data: permsRes } = useSWR<PermissionsApiResponse>('/api/admin/permissions', getFetcher);
  const { mutate } = useSWR('/api/admin/roles', getFetcher);
  const permissions = permsRes?.data ?? [];

  const EMPTY_FORM: RoleFormValues = {
    id: '',
    name: '',
    description: '',
    permissionKeys: [],
  };

  const handleSubmit = async (data: RoleFormValues) => {
    if (!data.name.trim() || !data.id.trim()) return;

    setIsSaving(true);
    try {
      await postFetcher('/api/admin/roles', {
        id: data.id.trim(),
        name: data.name.trim(),
        description: data.description.trim() || undefined,
        permissionKeys: data.permissionKeys,
      });
      await mutate();
      navigate('/admin/roles');
    } finally {
      setIsSaving(false);
    }
  };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('roles.list.title'), to: '/admin/roles' },
    { title: t('roles.add.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('roles.add.title')} items={BCrumb} />
      <TitleCard title={t('roles.add.title')}>
        <RoleForm
          defaultValues={EMPTY_FORM}
          permissions={permissions}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/admin/roles')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}
