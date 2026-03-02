import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from 'src/components/ui/form';
import type { Role } from 'src/types/admin';
import type { UserFormValues } from './types';

interface UserFormProps {
  defaultValues: UserFormValues;
  roles: Role[];
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: UserFormValues) => void | Promise<void>;
}

export function UserForm({
  defaultValues,
  roles,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: UserFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    id: z.string().optional(),
    displayName: z.string().min(1, t('users.errors.displayNameRequired')),
    email: z
      .string()
      .min(1, t('users.errors.emailRequired'))
      .email(t('users.errors.emailInvalid')),
    phoneNumber: z.string().optional(),
    password: isEdit
      ? z.string().optional()
      : z.string().min(1, t('users.errors.passwordRequired')),
    confirmPassword: z.string().min(1, t('users.errors.confirmPasswordRequired')),
    roleId: z.string().min(1, t('users.errors.roleRequired')),
    status: z.enum(['active', 'blocked']),
  }).refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: t('users.errors.passwordMismatch'),
  });

  const form = useForm<UserFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.id]);

  const handleSubmit = async (data: UserFormValues) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-4">
        <FormField
          control={form.control}
          name="displayName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('users.form.displayName.label')}</FormLabel>
              <FormControl>
                <Input {...field} placeholder={t('users.form.displayName.placeholder')} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('users.form.email.label')}</FormLabel>
              <FormControl>
                <Input {...field} placeholder={t('users.form.email.placeholder')} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('users.form.phoneNumber.label')}</FormLabel>
              <FormControl>
                <Input {...field} placeholder={t('users.form.phoneNumber.placeholder')} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {t('users.form.password.label')}{' '}
                  {isEdit && <span className="text-muted-foreground text-xs">
                    ({t('users.form.password.keepCurrent')})
                  </span>}
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    {...field}
                    placeholder={
                      isEdit
                        ? t('users.form.password.placeholderEdit')
                        : t('users.form.password.placeholder')
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('users.form.confirmPassword.label')}</FormLabel>
                <FormControl>
                  <Input type="password" {...field} placeholder={t('users.form.confirmPassword.placeholder')} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="roleId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('users.form.role.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t('users.form.role.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={String(r.id)} value={String(r.id)}>
                        {r.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('users.form.status.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t('users.form.status.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="active">{t('users.form.status.active')}</SelectItem>
                    <SelectItem value="blocked">{t('users.form.status.blocked')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-2 justify-end pt-2">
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
