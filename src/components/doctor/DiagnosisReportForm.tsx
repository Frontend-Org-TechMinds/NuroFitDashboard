import { useForm } from 'react-hook-form';
import { useFieldArray } from 'react-hook-form';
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
import { Button } from 'src/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import { Checkbox } from 'src/components/ui/checkbox';
import type { SessionType } from 'src/types/doctorReport';

const SESSION_TYPES: SessionType[] = [
  'gym',
  'hydrotherapy',
  'functional',
  'physical',
  'speech',
  'bladder_rehab',
  'swallowing',
  'other',
];

export interface DiagnosisReportFormValues {
  diagnosis: string;
  treatmentReport: string;
  sessions: { type: SessionType; count: number; durationMinutes: number }[];
  notifyScheduleCoordinator: boolean;
}

interface DiagnosisReportFormProps {
  reportType: 'initial' | 're_evaluation';
  defaultNotify?: boolean;
  isSaving: boolean;
  onSubmit: (data: DiagnosisReportFormValues) => void | Promise<void>;
}

export function DiagnosisReportForm({
  reportType,
  defaultNotify = true,
  isSaving,
  onSubmit,
}: DiagnosisReportFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    diagnosis: z.string().min(1, 'Diagnosis is required'),
    treatmentReport: z.string().min(1, 'Treatment report is required'),
    sessions: z
      .array(
        z.object({
          type: z.enum([
            'gym',
            'hydrotherapy',
            'functional',
            'physical',
            'speech',
            'bladder_rehab',
            'swallowing',
            'other',
          ]),
          count: z.number().min(1),
          durationMinutes: z.number().min(1),
        })
      )
      .optional()
      .default([]),
    notifyScheduleCoordinator: z.boolean(),
  });

  const form = useForm<DiagnosisReportFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      diagnosis: '',
      treatmentReport: '',
      sessions: [],
      notifyScheduleCoordinator: defaultNotify,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'sessions',
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="diagnosis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('doctor.report.diagnosis')}</FormLabel>
              <FormControl>
                <textarea
                  {...field}
                  placeholder={t('doctor.report.diagnosisPlaceholder')}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  rows={3}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="treatmentReport"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('doctor.report.treatmentReport')}</FormLabel>
              <FormControl>
                <textarea
                  {...field}
                  placeholder={t('doctor.report.treatmentReportPlaceholder')}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  rows={3}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <div className="flex items-center justify-between mb-2">
            <FormLabel>{t('doctor.report.sessions')}</FormLabel>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append({ type: 'gym', count: 1, durationMinutes: 60 })}
            >
              {t('doctor.report.addSession')}
            </Button>
          </div>
          {fields.map((field, index) => (
            <div key={field.id} className="flex flex-wrap items-end gap-3 mb-3 p-3 border rounded-md border-ld">
              <FormField
                control={form.control}
                name={`sessions.${index}.type`}
                render={({ field: f }) => (
                  <FormItem className="min-w-[140px]">
                    <FormLabel className="text-xs">{t('doctor.report.sessionType')}</FormLabel>
                    <Select onValueChange={f.onChange} value={f.value}>
                      <FormControl>
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {SESSION_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {t(`doctor.sessionTypes.${type}`)}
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
                name={`sessions.${index}.count`}
                render={({ field: f }) => (
                  <FormItem className="w-24">
                    <FormLabel className="text-xs">{t('doctor.report.count')}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        value={f.value ?? ''}
                        onChange={(e) => f.onChange(e.target.value === '' ? 0 : +e.target.value)}
                        className="h-9"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`sessions.${index}.durationMinutes`}
                render={({ field: f }) => (
                  <FormItem className="w-28">
                    <FormLabel className="text-xs">{t('doctor.report.durationMinutes')}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        value={f.value ?? ''}
                        onChange={(e) => f.onChange(e.target.value === '' ? 0 : +e.target.value)}
                        className="h-9"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                ×
              </Button>
            </div>
          ))}
        </div>

        <FormField
          control={form.control}
          name="notifyScheduleCoordinator"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm font-normal">
                  {t('doctor.report.notifySchedule')}
                </FormLabel>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isSaving}>
          {isSaving ? '...' : t('doctor.report.submit')}
        </Button>
      </form>
    </Form>
  );
}
