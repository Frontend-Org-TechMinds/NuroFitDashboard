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
import { Button } from 'src/components/ui/button';
import type { InventoryItem } from 'src/types/inventory';

export interface InventoryFormValues {
  name: string;
  code: string;
  category: string;
  quantity: number;
  unit: string;
  minQuantity: number;
}

interface InventoryFormProps {
  defaultValues: InventoryFormValues;
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: InventoryFormValues) => void | Promise<void>;
}

export function InventoryForm({
  defaultValues,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: InventoryFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    name: z.string().min(1, t('inventory.errors.nameRequired')),
    code: z.string().min(1, t('inventory.errors.codeRequired')),
    category: z.string().optional(),
    quantity: z
      .number({ invalid_type_error: t('inventory.errors.quantityRequired') })
      .min(0, t('inventory.errors.quantityMin')),
    unit: z.string().min(1, t('inventory.errors.unitRequired')),
    minQuantity: z
      .number({ invalid_type_error: t('inventory.errors.minQuantityMin') })
      .min(0, t('inventory.errors.minQuantityMin')),
  });

  const form = useForm<InventoryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.name, defaultValues.code]);

  const handleSubmit = async (data: InventoryFormValues) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('inventory.form.name.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('inventory.form.name.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('inventory.form.code.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('inventory.form.code.placeholder')}
                    className="h-10"
                    disabled={isEdit}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('inventory.form.category.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t('inventory.form.category.placeholder')}
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('inventory.form.quantity.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    placeholder={t('inventory.form.quantity.placeholder')}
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
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('inventory.form.unit.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('inventory.form.unit.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="minQuantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('inventory.form.minQuantity.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    placeholder={t('inventory.form.minQuantity.placeholder')}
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

export function inventoryToFormValues(item: InventoryItem): InventoryFormValues {
  return {
    name: item.name,
    code: item.code,
    category: item.category ?? '',
    quantity: item.quantity,
    unit: item.unit,
    minQuantity: item.minQuantity,
  };
}
