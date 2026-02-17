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
  FormDescription,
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
import type { Room, RoomType, OccupancyStatus } from 'src/types/room';

export interface RoomFormValues {
  name: string;
  type: RoomType;
  bedCount: number;
  capacity: number;
  occupancyStatus?: OccupancyStatus;
  notes?: string;
}

interface RoomFormProps {
  defaultValues: RoomFormValues;
  isEdit: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (data: RoomFormValues) => void | Promise<void>;
}

export function RoomForm({
  defaultValues,
  isEdit,
  isSaving,
  onCancel,
  onSubmit,
}: RoomFormProps) {
  const { t } = useTranslation();

  const formSchema = z.object({
    name: z.string().min(1, t('rooms.errors.nameRequired')),
    type: z.enum(['accommodation', 'session'], {
      errorMap: () => ({ message: t('rooms.errors.typeRequired') }),
    }),
    bedCount: z.number().min(0, t('rooms.errors.bedCountMin')),
    capacity: z.number().min(1, t('rooms.errors.capacityMin')),
    occupancyStatus: z.enum(['vacant', 'occupied', 'partial']).optional(),
    notes: z.string().optional(),
  });

  const form = useForm<RoomFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const roomType = form.watch('type');

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues.name, defaultValues.type]);

  const handleSubmit = async (data: RoomFormValues) => {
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
                <FormLabel>{t('rooms.form.name.label')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('rooms.form.name.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('rooms.form.type.label')}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={isEdit}
                >
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('rooms.form.type.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="accommodation">
                      {t('rooms.form.type.accommodation')}
                    </SelectItem>
                    <SelectItem value="session">
                      {t('rooms.form.type.session')}
                    </SelectItem>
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
            name="bedCount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('rooms.form.bedCount.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    value={field.value ?? ''}
                    onChange={(e) =>
                      field.onChange(e.target.value === '' ? 0 : +e.target.value)
                    }
                    placeholder={t('rooms.form.bedCount.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormDescription>{t('rooms.form.bedCount.hint')}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="capacity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('rooms.form.capacity.label')}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={1}
                    value={field.value ?? ''}
                    onChange={(e) =>
                      field.onChange(e.target.value === '' ? undefined : +e.target.value)
                    }
                    placeholder={t('rooms.form.capacity.placeholder')}
                    className="h-10"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {roomType === 'accommodation' && (
          <FormField
            control={form.control}
            name="occupancyStatus"
            render={({ field }) => (
              <FormItem className="sm:max-w-xs">
                <FormLabel>{t('rooms.form.occupancyStatus.label')}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value ?? 'vacant'}
                >
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder={t('rooms.form.occupancyStatus.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="vacant">{t('rooms.form.occupancyStatus.vacant')}</SelectItem>
                    <SelectItem value="occupied">{t('rooms.form.occupancyStatus.occupied')}</SelectItem>
                    <SelectItem value="partial">{t('rooms.form.occupancyStatus.partial')}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('rooms.form.notes.label')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  placeholder={t('rooms.form.notes.placeholder')}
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

export function roomToFormValues(room: Room): RoomFormValues {
  return {
    name: room.name,
    type: room.type,
    bedCount: room.bedCount ?? 0,
    capacity: room.capacity,
    occupancyStatus: room.occupancyStatus ?? 'vacant',
    notes: room.notes ?? '',
  };
}
