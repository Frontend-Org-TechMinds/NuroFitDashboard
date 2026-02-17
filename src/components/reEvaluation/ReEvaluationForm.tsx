import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from 'src/components/ui/form';
import { Input } from 'src/components/ui/input';
import { Button } from 'src/components/ui/button';
import { Textarea } from 'src/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import { Calendar } from 'src/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from 'src/components/ui/popover';
import { cn } from 'src/lib/utils';
import type { Patient } from 'src/types/patient';
import type {
  ReEvaluationPatientType,
  ReEvaluationStatus,
} from 'src/types/reEvaluation';

export interface ReEvaluationFormValues {
  patientId: string;
  patientType: ReEvaluationPatientType;
  reEvaluationAt: string;
  status: ReEvaluationStatus;
  notes: string;
}

interface ReEvaluationFormProps {
  defaultValues: ReEvaluationFormValues;
  patients: Patient[];
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: ReEvaluationFormValues) => void | Promise<void>;
}

export function ReEvaluationForm({
  defaultValues,
  patients,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: ReEvaluationFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    patientId: z.string().min(1, t('reEvaluation.errors.patientRequired')),
    patientType: z.enum(['internal', 'external'], {
      errorMap: () => ({ message: t('reEvaluation.errors.patientTypeRequired') }),
    }),
    reEvaluationAt: z.string().min(1, t('reEvaluation.errors.reEvaluationAtRequired')),
    status: z.enum(['scheduled', 'completed', 'cancelled'], {
      errorMap: () => ({ message: t('reEvaluation.errors.statusRequired') }),
    }),
    notes: z.string().optional(),
  });

  const form = useForm<ReEvaluationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.patientId, defaultValues.reEvaluationAt]);

  const handleSubmit = async (data: ReEvaluationFormValues) => {
    await onSubmit(data);
  };

  const reEvaluationAt = form.watch('reEvaluationAt');
  const reEvaluationDate = reEvaluationAt
    ? (() => {
        try {
          const d = new Date(reEvaluationAt);
          return isNaN(d.getTime()) ? undefined : d;
        } catch {
          return undefined;
        }
      })()
    : undefined;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="patientId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('reEvaluation.form.patient.label')}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={isEdit}
                >
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('reEvaluation.form.patient.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {patients.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} ({p.phone})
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
            name="patientType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('reEvaluation.form.patientType.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('reEvaluation.form.patientType.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="external">{t('reEvaluation.form.patientType.external')}</SelectItem>
                    <SelectItem value="internal">{t('reEvaluation.form.patientType.internal')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="reEvaluationAt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('reEvaluation.form.reEvaluationAt.label')}</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          'h-10 w-full justify-start text-left font-normal',
                          !reEvaluationDate && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {reEvaluationDate
                          ? format(reEvaluationDate, 'PPP p')
                          : t('reEvaluation.form.reEvaluationAt.placeholder')}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={reEvaluationDate}
                      onSelect={(d) => field.onChange(d ? d.toISOString() : '')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('reEvaluation.form.status.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('reEvaluation.form.status.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="scheduled">{t('reEvaluation.form.status.scheduled')}</SelectItem>
                    <SelectItem value="completed">{t('reEvaluation.form.status.completed')}</SelectItem>
                    <SelectItem value="cancelled">{t('reEvaluation.form.status.cancelled')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('reEvaluation.form.notes.label')}</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t('reEvaluation.form.notes.placeholder')}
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

export function reEvaluationToFormValues(
  item: { patientId: string; patientType: ReEvaluationPatientType; reEvaluationAt: string; status: ReEvaluationStatus; notes?: string }
): ReEvaluationFormValues {
  return {
    patientId: item.patientId,
    patientType: item.patientType,
    reEvaluationAt: item.reEvaluationAt,
    status: item.status,
    notes: item.notes ?? '',
  };
}
