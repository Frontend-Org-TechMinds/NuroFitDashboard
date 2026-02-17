import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from 'src/components/ui/dialog';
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
import type { InventoryItem } from 'src/types/inventory';
import type { WarehouseMovementType } from 'src/types/inventory';

export interface MovementFormValues {
  itemId: string;
  quantity: number;
  takenBy: string;
  reason: string;
}

interface MovementFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: WarehouseMovementType;
  items: InventoryItem[];
  isSaving: boolean;
  onSubmit: (data: MovementFormValues) => void | Promise<void>;
}

export function MovementFormDialog({
  open,
  onOpenChange,
  type,
  items,
  isSaving,
  onSubmit,
}: MovementFormDialogProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    itemId: z.string().min(1),
    quantity:
      type === 'adjustment'
        ? z.number().refine((v) => v !== 0, {
            message: t('inventory.movement.quantityChangeError'),
          })
        : z.number().min(0.01),
    takenBy: z.string().min(1),
    reason: z.string().optional(),
  });

  const form = useForm<MovementFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      itemId: '',
      quantity: 0,
      takenBy: '',
      reason: '',
    },
  });

  const title =
    type === 'in'
      ? t('inventory.movement.titleReceive')
      : type === 'out'
        ? t('inventory.movement.titleIssue')
        : t('inventory.movement.titleAdjust');

  const handleSubmit = async (data: MovementFormValues) => {
    await onSubmit(data);
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="itemId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('inventory.movement.item')}</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder={t('inventory.form.name.placeholder')} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {items.map((i) => (
                        <SelectItem key={i.id} value={i.id}>
                          {i.name} ({i.code}) — {i.quantity} {i.unit}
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
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('inventory.movement.quantity')}</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step={1}
                      min={type === 'adjustment' ? undefined : 0}
                      placeholder={type === 'adjustment' ? '+ or -' : '0'}
                      value={field.value === 0 ? '' : field.value}
                      onChange={(e) => field.onChange(e.target.value === '' ? 0 : +e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="takenBy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('inventory.movement.takenBy')}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder={t('inventory.movement.takenByPlaceholder')}
                      className="h-10"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('inventory.movement.reason')}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder={t('inventory.movement.reasonPlaceholder')}
                      className="h-10"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                {t('common.actions.cancel')}
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? t('common.actions.saving') : t('common.actions.save')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
