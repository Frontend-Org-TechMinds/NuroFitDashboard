import { useContext } from 'react';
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
import { PatientsContext } from 'src/context/patientContext';

export interface ReceiptFormValues {
  patientId: string;
  amount: number;
  amountInLetters: string;
  numberOfSessions: number;
}

interface ReceiptFormProps {
  defaultValues: ReceiptFormValues;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: ReceiptFormValues) => void | Promise<void>;
}

export function ReceiptForm({
  defaultValues,
  isSaving,
  onCancel,
  onSubmit,
}: ReceiptFormProps) {
  const { t } = useTranslation();
  const patientsCtx = useContext(PatientsContext);
  const patients = patientsCtx?.patients ?? [];

  const formSchema = z.object({
    patientId: z.string().min(1, t('receipts.errors.patientRequired')),
    amount: z
      .number({ invalid_type_error: t('receipts.errors.amountRequired') })
      .min(0, t('receipts.errors.amountMin')),
    amountInLetters: z.string().min(1, t('receipts.errors.amountInLettersRequired')),
    numberOfSessions: z
      .number({ invalid_type_error: t('receipts.errors.numberOfSessionsRequired') })
      .min(0, t('receipts.errors.numberOfSessionsMin')),
  });

  const form = useForm<ReceiptFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const handleSubmit = async (data: ReceiptFormValues) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
        <FormField
          control={form.control}
          name="patientId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('receipts.form.patient.label')}</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder={t('receipts.form.patient.placeholder')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {patients.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('receipts.form.amount.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.01"
                    min={0}
                    placeholder={t('receipts.form.amount.placeholder')}
                    className="h-10"
                    value={field.value === 0 ? '' : field.value}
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
            name="numberOfSessions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('receipts.form.numberOfSessions.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    placeholder={t('receipts.form.numberOfSessions.placeholder')}
                    className="h-10"
                    value={field.value === 0 ? '' : field.value}
                    onChange={(e) =>
                      field.onChange(e.target.value === '' ? 0 : +e.target.value)
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="amountInLetters"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('receipts.form.amountInLetters.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder={t('receipts.form.amountInLetters.placeholder')}
                  className="h-10"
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
