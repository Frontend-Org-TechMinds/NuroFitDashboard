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
import type { CustodyEntryType } from 'src/types/custody';

export interface CustodyFormValues {
  type: CustodyEntryType;
  amount: number;
  purpose: string;
  recipient: string;
}

interface CustodyFormProps {
  defaultValues: CustodyFormValues;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: CustodyFormValues) => void | Promise<void>;
}

export function CustodyForm({
  defaultValues,
  isSaving,
  onCancel,
  onSubmit,
}: CustodyFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    type: z.enum(['deposit', 'withdrawal'], {
      errorMap: () => ({ message: t('custody.errors.typeRequired') }),
    }),
    amount: z
      .number({ invalid_type_error: t('custody.errors.amountRequired') })
      .min(0.01, t('custody.errors.amountMin')),
    purpose: z.string().min(1, t('custody.errors.purposeRequired')),
    recipient: z.string().optional(),
  });

  const form = useForm<CustodyFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const currentType = form.watch('type');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('custody.form.type.label')}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('custody.form.type.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="deposit">{t('custody.form.type.deposit')}</SelectItem>
                    <SelectItem value="withdrawal">{t('custody.form.type.withdrawal')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('custody.form.amount.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    step={0.01}
                    placeholder={t('custody.form.amount.placeholder')}
                    value={field.value === 0 ? '' : field.value}
                    onChange={(e) =>
                      field.onChange(e.target.value === '' ? 0 : +e.target.value)
                    }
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
          name="purpose"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('custody.form.purpose.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder={t('custody.form.purpose.placeholder')}
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {currentType === 'withdrawal' && (
          <FormField
            control={form.control}
            name="recipient"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('custody.form.recipient.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    placeholder={t('custody.form.recipient.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSaving}>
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
