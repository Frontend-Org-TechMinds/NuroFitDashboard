import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from 'src/components/ui/form';
import { Input } from 'src/components/ui/input';
import { Textarea } from 'src/components/ui/textarea';
import { Button } from 'src/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import type { Complaint, ComplaintSource, ComplaintStatus, ComplaintPriority } from 'src/types/complaint';

export interface ComplaintFormValues {
  source: ComplaintSource;
  authorName: string;
  subject: string;
  description: string;
  status: ComplaintStatus;
  priority?: ComplaintPriority;
  response?: string;
}

interface ComplaintFormProps {
  defaultValues: ComplaintFormValues;
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: ComplaintFormValues) => void | Promise<void>;
}

export function ComplaintForm({
  defaultValues,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: ComplaintFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    source: z.enum(['patient', 'staff', 'doctor'], {
      errorMap: () => ({ message: t('complaints.errors.sourceRequired') }),
    }),
    authorName: z.string().min(1, t('complaints.errors.authorNameRequired')),
    subject: z.string().min(1, t('complaints.errors.subjectRequired')),
    description: z.string().min(1, t('complaints.errors.descriptionRequired')),
    status: z.enum(['open', 'in_progress', 'resolved', 'closed'], {
      errorMap: () => ({ message: t('complaints.errors.statusRequired') }),
    }),
    priority: z.enum(['low', 'medium', 'high']).optional(),
    response: z.string().optional(),
  });

  const form = useForm<ComplaintFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.subject, defaultValues.source]);

  const handleSubmit = async (data: ComplaintFormValues) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="source"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('complaints.form.source.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value} disabled={isEdit}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('complaints.form.source.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="patient">{t('complaints.list.sourcePatient')}</SelectItem>
                    <SelectItem value="staff">{t('complaints.list.sourceStaff')}</SelectItem>
                    <SelectItem value="doctor">{t('complaints.list.sourceDoctor')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="authorName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('complaints.form.authorName.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('complaints.form.authorName.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('complaints.form.subject.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder={t('complaints.form.subject.placeholder')}
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('complaints.form.description.label')}</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t('complaints.form.description.placeholder')}
                  className="min-h-[100px]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('complaints.form.status.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('complaints.form.status.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="open">{t('complaints.list.statusOpen')}</SelectItem>
                    <SelectItem value="in_progress">{t('complaints.list.statusInProgress')}</SelectItem>
                    <SelectItem value="resolved">{t('complaints.list.statusResolved')}</SelectItem>
                    <SelectItem value="closed">{t('complaints.list.statusClosed')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="priority"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('complaints.form.priority.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ''}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('complaints.form.priority.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="low">{t('complaints.form.priority.low')}</SelectItem>
                    <SelectItem value="medium">{t('complaints.form.priority.medium')}</SelectItem>
                    <SelectItem value="high">{t('complaints.form.priority.high')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="response"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('complaints.form.response.label')}</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t('complaints.form.response.placeholder')}
                  className="min-h-[80px]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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

export function complaintToFormValues(complaint: Complaint): ComplaintFormValues {
  return {
    source: complaint.source,
    authorName: complaint.authorName,
    subject: complaint.subject,
    description: complaint.description,
    status: complaint.status,
    priority: complaint.priority,
    response: complaint.response ?? '',
  };
}
