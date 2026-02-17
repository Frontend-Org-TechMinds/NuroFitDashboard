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
import type { Patient, PatientType, PatientStatus } from 'src/types/patient';

export interface PatientFormValues {
  type: PatientType;
  name: string;
  age: number;
  phone: string;
  referralSource: string;
  firstAssessmentAt: string;
  companionPhone: string;
  balance: number;
  status: PatientStatus;
}

interface PatientFormProps {
  defaultValues: PatientFormValues;
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: PatientFormValues) => void | Promise<void>;
}

export function PatientForm({
  defaultValues,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: PatientFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    type: z.enum(['external', 'internal']),
    name: z.string().min(1, t('patients.errors.nameRequired')),
    age: z
      .number({ invalid_type_error: t('patients.errors.ageRequired') })
      .min(1, t('patients.errors.ageMin')),
    phone: z.string().min(1, t('patients.errors.phoneRequired')),
    referralSource: z.string().optional(),
    firstAssessmentAt: z.string().optional(),
    companionPhone: z.string().optional(),
    balance: z.number(),
    status: z.enum(['in_treatment', 'completed'], {
      errorMap: () => ({ message: t('patients.errors.statusRequired') }),
    }),
  });

  const form = useForm<PatientFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.name, defaultValues.phone]);

  const handleSubmit = async (data: PatientFormValues) => {
    await onSubmit(data);
  };

  const firstAssessmentAt = form.watch('firstAssessmentAt');
  const firstAssessmentDate = firstAssessmentAt
    ? (() => {
        try {
          const d = new Date(firstAssessmentAt);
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
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.type.label')}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={isEdit}
                >
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('patients.form.type.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="external">{t('patients.form.type.external')}</SelectItem>
                    <SelectItem value="internal">{t('patients.form.type.internal')}</SelectItem>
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
                <FormLabel>{t('patients.form.status.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('patients.form.status.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="in_treatment">{t('patients.form.status.in_treatment')}</SelectItem>
                    <SelectItem value="completed">{t('patients.form.status.completed')}</SelectItem>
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
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.name.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('patients.form.name.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.age.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder={t('patients.form.age.placeholder')}
                    className="h-10"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value === '' ? 0 : +e.target.value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.phone.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('patients.form.phone.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="companionPhone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.companionPhone.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    placeholder={t('patients.form.companionPhone.placeholder')}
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
          name="referralSource"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('patients.form.referralSource.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t('patients.form.referralSource.placeholder')}
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="firstAssessmentAt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.firstAssessmentAt.label')}</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          'h-10 w-full justify-start text-left font-normal',
                          !firstAssessmentDate && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {firstAssessmentDate
                          ? format(firstAssessmentDate, 'PPP')
                          : t('patients.form.firstAssessmentAt.placeholder')}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={firstAssessmentDate}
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
            name="balance"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('patients.form.balance.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder={t('patients.form.balance.placeholder')}
                    className="h-10"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value === '' ? 0 : +e.target.value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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

export function patientToFormValues(patient: Patient): PatientFormValues {
  return {
    type: patient.type,
    name: patient.name,
    age: patient.age,
    phone: patient.phone,
    referralSource: patient.referralSource ?? '',
    firstAssessmentAt: patient.firstAssessmentAt ?? '',
    companionPhone: patient.companionPhone ?? '',
    balance: patient.balance,
    status: patient.status,
  };
}
