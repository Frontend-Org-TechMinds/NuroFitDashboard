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
import { Button } from 'src/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import type { Patient } from 'src/types/patient';
import type { DailyRevenueEntryType, PaymentMethod } from 'src/types/dailyRevenue';

export interface DailyRevenueFormValues {
  type: DailyRevenueEntryType;
  patientId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  reason: string;
}

interface DailyRevenueFormProps {
  defaultValues: DailyRevenueFormValues;
  patients: Patient[];
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: DailyRevenueFormValues) => void | Promise<void>;
}

export function DailyRevenueForm({
  defaultValues,
  patients,
  isSaving,
  onCancel,
  onSubmit,
}: DailyRevenueFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    type: z.enum(['income', 'withdrawal'], {
      errorMap: () => ({ message: t('dailyRevenue.errors.typeRequired') }),
    }),
    patientId: z.string().min(1, t('dailyRevenue.errors.patientRequired')),
    amount: z
      .number({ invalid_type_error: t('dailyRevenue.errors.amountRequired') })
      .min(0.01, t('dailyRevenue.errors.amountMin')),
    paymentMethod: z.enum(['cash', 'card', 'transfer', 'other'], {
      errorMap: () => ({ message: t('dailyRevenue.errors.paymentMethodRequired') }),
    }),
    reason: z.string().optional(),
  });

  const form = useForm<DailyRevenueFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const currentType = form.watch('type');

  const handleSubmit = async (data: DailyRevenueFormValues) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('dailyRevenue.form.type.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('dailyRevenue.form.type.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="income">{t('dailyRevenue.form.type.income')}</SelectItem>
                    <SelectItem value="withdrawal">{t('dailyRevenue.form.type.withdrawal')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="patientId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('dailyRevenue.form.patient.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('dailyRevenue.form.patient.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {patients.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} — {p.balance}
                      </SelectItem>
                    ))}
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
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('dailyRevenue.form.amount.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder={t('dailyRevenue.form.amount.placeholder')}
                    className="h-10"
                    value={field.value ?? ''}
                    onChange={(e) =>
                      field.onChange(e.target.value === '' ? 0 : +e.target.value)
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('dailyRevenue.form.paymentMethod.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('dailyRevenue.form.paymentMethod.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="cash">{t('dailyRevenue.form.paymentMethod.cash')}</SelectItem>
                    <SelectItem value="card">{t('dailyRevenue.form.paymentMethod.card')}</SelectItem>
                    <SelectItem value="transfer">{t('dailyRevenue.form.paymentMethod.transfer')}</SelectItem>
                    <SelectItem value="other">{t('dailyRevenue.form.paymentMethod.other')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {currentType === 'withdrawal' && (
          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('dailyRevenue.form.reason.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    placeholder={t('dailyRevenue.form.reason.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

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
