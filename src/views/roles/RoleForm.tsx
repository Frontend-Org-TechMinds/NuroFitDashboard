import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Checkbox } from 'src/components/ui/checkbox';
import { Badge } from 'src/components/ui/badge';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from 'src/components/ui/form';
import type { PermissionDefinition } from 'src/types/admin';
import type { RoleFormValues } from './types';

const CRUD_ACTIONS = [
  { key: 'read', label: 'View', icon: 'solar:eye-line-duotone' },
  { key: 'create', label: 'Add', icon: 'solar:add-circle-line-duotone' },
  { key: 'update', label: 'Edit', icon: 'solar:pen-new-square-line-duotone' },
  { key: 'delete', label: 'Delete', icon: 'solar:trash-bin-minimalistic-line-duotone' },
] as const;

const EXTRA_ACTIONS = [
  { key: 'manage', label: 'Manage', icon: 'solar:settings-minimalistic-line-duotone' },
  { key: 'block', label: 'Block', icon: 'solar:lock-keyhole-line-duotone' },
] as const;

type ActionKey = (typeof CRUD_ACTIONS)[number]['key'] | (typeof EXTRA_ACTIONS)[number]['key'];

function getActionFromKey(permissionKey: string): ActionKey | null {
  const action = permissionKey.split('.').pop();
  if (!action) return null;
  if (CRUD_ACTIONS.some((a) => a.key === action)) return action as (typeof CRUD_ACTIONS)[number]['key'];
  if (EXTRA_ACTIONS.some((a) => a.key === action)) return action as (typeof EXTRA_ACTIONS)[number]['key'];
  return null;
}

function getResourceFromKey(permissionKey: string): string {
  const parts = permissionKey.split('.');
  if (parts.length >= 2) return parts[0];
  return permissionKey;
}

interface RoleFormProps {
  defaultValues: RoleFormValues;
  permissions: PermissionDefinition[];
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: RoleFormValues) => void | Promise<void>;
}

export function RoleForm({
  defaultValues,
  permissions,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: RoleFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    id: isEdit
      ? z.string().optional()
      : z.string().min(1, t('roles.errors.idRequired')),
    name: z.string().min(1, t('roles.errors.nameRequired')),
    description: z.string().optional(),
    permissionKeys: z.array(z.string()).default([]),
  });

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.id]);

  const handleSubmit = async (data: RoleFormValues) => {
    await onSubmit(data);
  };

  const permissionKeys = form.watch('permissionKeys');

  const togglePermission = (key: string) => {
    const current = form.getValues('permissionKeys');
    const updated = current.includes(key)
      ? current.filter((k) => k !== key)
      : [...current, key];
    form.setValue('permissionKeys', updated);
  };

  // Group by module, then by resource (prefix of key)
  const byModule = permissions.reduce<Record<string, PermissionDefinition[]>>((acc, p) => {
    const m = p.module || 'other';
    if (!acc[m]) acc[m] = [];
    acc[m].push(p);
    return acc;
  }, {});

  // Within each module, group by resource and list actions
  const moduleStructure = Object.entries(byModule).map(([moduleName, perms]) => {
    const byResource = perms.reduce<Record<string, PermissionDefinition[]>>((acc, p) => {
      const res = getResourceFromKey(p.key);
      if (!acc[res]) acc[res] = [];
      acc[res].push(p);
      return acc;
    }, {});
    const resources = Object.entries(byResource).map(([resName, resPerms]) => ({
      name: resName,
      perms: resPerms,
    }));
    return { moduleName, resources, allPerms: perms };
  });

  const toggleModuleAction = (moduleName: string, action: string, checked: boolean) => {
    const permsInModule = byModule[moduleName] ?? [];
    const keysForAction = permsInModule
      .filter((p) => getActionFromKey(p.key) === action)
      .map((p) => p.key);
    const current = form.getValues('permissionKeys');
    let next = current;
    if (checked) {
      next = [...new Set([...next, ...keysForAction])];
    } else {
      next = next.filter((k) => !keysForAction.includes(k));
    }
    form.setValue('permissionKeys', next);
  };

  const allModuleActionChecked = (moduleName: string, action: string) => {
    const permsInModule = byModule[moduleName] ?? [];
    const keysForAction = permsInModule
      .filter((p) => getActionFromKey(p.key) === action)
      .map((p) => p.key);
    if (keysForAction.length === 0) return false;
    return keysForAction.every((k) => permissionKeys.includes(k));
  };

  const moduleDisplayName = (name: string) =>
    name.charAt(0).toUpperCase() + name.slice(1).replace(/_/g, ' ');
  const resourceDisplayName = (name: string) =>
    name.charAt(0).toUpperCase() + name.slice(1).replace(/_/g, ' ');

  const selectedCount = permissionKeys.length;

  const selectAllPermissions = () => {
    const allKeys = permissions.map((p) => p.key);
    form.setValue('permissionKeys', [...new Set([...permissionKeys, ...allKeys])]);
  };

  const clearAllPermissions = () => {
    form.setValue('permissionKeys', []);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
        {/* Basic info */}
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('roles.form.name.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('roles.form.name.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {!isEdit && (
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('roles.form.id.label')}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder={t('roles.form.id.placeholder')}
                      className="h-10"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('roles.form.description.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder={t('roles.form.description.placeholder')}
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Permissions section */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ld">{t('roles.form.permissions.title')}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t('roles.form.permissions.description')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="font-medium tabular-nums">
                {selectedCount} {t('roles.form.permissions.selected')}
              </Badge>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-2 text-xs"
                  onClick={clearAllPermissions}
                  type="button"
                >
                  {t('roles.form.permissions.clearAll')}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="h-8 px-2 text-xs"
                  onClick={selectAllPermissions}
                  type="button"
                >
                  {t('roles.form.permissions.selectAll')}
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 max-h-[520px] overflow-auto pr-1">
            {moduleStructure.map(({ moduleName, resources, allPerms }) => {
              const moduleSelected = allPerms.filter((p) => permissionKeys.includes(p.key)).length;
              return (
                <div
                  key={moduleName}
                  className="rounded-xl border border-ld bg-card shadow-sm overflow-hidden flex flex-col min-w-0"
                >
                  {/* Module header with global toggles */}
                  <div className="flex items-center gap-4 p-4 bg-muted/40 border-b border-ld shrink-0">
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon icon="solar:shield-check-line-duotone" className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-sm truncate capitalize">
                        {moduleDisplayName(moduleName)}
                      </span>
                      {moduleSelected > 0 && (
                        <Badge variant="outline" className="shrink-0 text-xs font-normal">
                          {moduleSelected}
                        </Badge>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      {CRUD_ACTIONS.map(({ key: action, label, icon }) => {
                        const keysForAction = allPerms
                          .filter((p) => getActionFromKey(p.key) === action)
                          .map((p) => p.key);
                        if (keysForAction.length === 0) return null;
                        const checked = allModuleActionChecked(moduleName, action);
                        return (
                          <label
                            key={action}
                            className="flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-ld"
                            title={label}
                          >
                            <Checkbox
                              checked={checked}
                              onCheckedChange={(c) =>
                                toggleModuleAction(moduleName, action, c === true)
                              }
                            />
                            <Icon icon={icon} className="h-3.5 w-3.5 opacity-70" />
                          </label>
                        );
                      })}
                      {EXTRA_ACTIONS.map(({ key: action, label, icon }) => {
                        const keysForAction = allPerms
                          .filter((p) => getActionFromKey(p.key) === action)
                          .map((p) => p.key);
                        if (keysForAction.length === 0) return null;
                        const checked = allModuleActionChecked(moduleName, action);
                        return (
                          <label
                            key={action}
                            className="flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-ld"
                            title={label}
                          >
                            <Checkbox
                              checked={checked}
                              onCheckedChange={(c) =>
                                toggleModuleAction(moduleName, action, c === true)
                              }
                            />
                            <Icon icon={icon} className="h-3.5 w-3.5 opacity-70" />
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Resource rows */}
                  <div className="divide-y divide-ld/50">
                    {resources.map(({ name: resName, perms }) => (
                      <div
                        key={resName}
                        className="flex justify-between items-center gap-4 px-4 py-2.5 transition-colors hover:bg-muted/20"
                      >
                        <span className="min-w-[88px] text-sm font-medium capitalize text-ld">
                          {resourceDisplayName(resName)}
                        </span>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          {CRUD_ACTIONS.map(({ key: action, icon: actionIcon }) => {
                            const p = perms.find((p) => getActionFromKey(p.key) === action);
                            if (!p) return null;
                            return (
                              <label
                                key={p.key}
                                className="flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted/50 hover:text-ld"
                                title={CRUD_ACTIONS.find((a) => a.key === action)?.label}
                              >
                                <Checkbox
                                  checked={permissionKeys.includes(p.key)}
                                  onCheckedChange={() => togglePermission(p.key)}
                                />
                                <Icon icon={actionIcon} className="h-3.5 w-3.5" />
                              </label>
                            );
                          })}
                          {EXTRA_ACTIONS.map(({ key: action, icon: actionIcon }) => {
                            const p = perms.find((p) => getActionFromKey(p.key) === action);
                            if (!p) return null;
                            return (
                              <label
                                key={p.key}
                                className="flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted/50 hover:text-ld"
                                title={EXTRA_ACTIONS.find((a) => a.key === action)?.label}
                              >
                                <Checkbox
                                  checked={permissionKeys.includes(p.key)}
                                  onCheckedChange={() => togglePermission(p.key)}
                                />
                                <Icon icon={actionIcon} className="h-3.5 w-3.5" />
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-end border-t border-ld pt-4">
          <Button variant="outline" onClick={onCancel} disabled={isSaving} type="button">
            {t('common.actions.cancel')}
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? t('common.actions.saving') : t('common.actions.save')}
          </Button>
        </div>
      </form>
    </Form>
  );
}
