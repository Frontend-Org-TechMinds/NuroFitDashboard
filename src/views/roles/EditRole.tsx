import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';
import type { Role } from 'src/types/admin';
import type { PermissionsApiResponse, RolesApiResponse, RoleFormValues } from './types';
import { RoleForm } from './RoleForm';
import { mockRolesRes, mockPermissionsRes } from './mockData';

export default function EditRole() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RoleFormValues>({
    id: '',
    name: '',
    description: '',
    permissionKeys: [],
  });
  const [isSaving, setIsSaving] = useState(false);

  const { data: rolesRes } = useSWR<RolesApiResponse>('/api/admin/roles', getFetcher);
  const { data: permsRes } = useSWR<PermissionsApiResponse>('/api/admin/permissions', getFetcher);
  const { mutate } = useSWR('/api/admin/roles', getFetcher);

  const roles = rolesRes?.data ?? mockRolesRes.data;
  const permissions = permsRes?.data ?? mockPermissionsRes.data;
  const role = roles.find((r: Role) => String(r.id) === id);

  useEffect(() => {
    if (role) {
      setFormData({
        id: String(role.id),
        name: role.name ?? '',
        description: role.description ?? '',
        permissionKeys: role.permissionKeys ?? [],
      });
    }
  }, [role]);

  const handleSubmit = async (data: RoleFormValues) => {
    if (!id || !data.name.trim()) return;

    setIsSaving(true);
    try {
      await putFetcher(`/api/admin/roles/${id}`, {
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
    { title: t('roles.edit.title') },
  ];

  if (id && roles.length > 0 && !role) {
    return (
      <>
        <BreadcrumbComp title={t('roles.edit.title')} items={BCrumb} />
        <TitleCard title={t('roles.edit.notFound')}>
          <p className="text-ld">{t('roles.edit.notFoundMessage', { id })}</p>
          <Button variant="outline" onClick={() => navigate('/admin/roles')} className="mt-2">
            {t('roles.edit.backToRoles')}
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('roles.edit.title')} items={BCrumb} />
      <TitleCard title={t('roles.edit.title')}>
        <RoleForm
          defaultValues={formData}
          permissions={permissions}
          isEdit={true}
          isSaving={isSaving}
          onCancel={() => navigate('/admin/roles')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}
