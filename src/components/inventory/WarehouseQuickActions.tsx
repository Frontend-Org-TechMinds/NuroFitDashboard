import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import { Button } from 'src/components/ui/button';
import { MovementFormDialog, type MovementFormValues } from 'src/components/inventory/MovementFormDialog';
import { useToast } from 'src/hooks/use-toast';
import type { InventoryItem } from 'src/types/inventory';
import type { WarehouseMovementType } from 'src/types/inventory';

interface WarehouseQuickActionsProps {
  items: InventoryItem[];
  isSavingMovement: boolean;
  onRecordMovement: (
    itemId: string,
    type: WarehouseMovementType,
    quantityDelta: number,
    takenBy: string,
    reason?: string
  ) => Promise<void>;
}

export function WarehouseQuickActions({
  items,
  isSavingMovement,
  onRecordMovement,
}: WarehouseQuickActionsProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [dialogType, setDialogType] = useState<WarehouseMovementType | null>(null);

  const handleMovementSubmit = async (data: MovementFormValues) => {
    if (!dialogType) return;
    const item = items.find((i) => i.id === data.itemId);
    if (!item) return;
    if (dialogType === 'out' && data.quantity > item.quantity) {
      toast({
        title: t('inventory.movement.quantityExceedsAvailable'),
        variant: 'destructive',
      });
      return;
    }
    const delta =
      dialogType === 'in'
        ? data.quantity
        : dialogType === 'out'
          ? -data.quantity
          : data.quantity;
    if (dialogType === 'adjustment' && item.quantity + delta < 0) {
      toast({
        title: t('inventory.movement.resultingQuantityNegative'),
        variant: 'destructive',
      });
      return;
    }
    await onRecordMovement(
      data.itemId,
      dialogType,
      delta,
      data.takenBy,
      data.reason || undefined
    );
  };

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <span className="text-sm font-medium text-bodytext">{t('inventory.list.quickActions')}:</span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setDialogType('in')}
        disabled={items.length === 0}
      >
        <Icon icon="solar:box-minimalistic-line-duotone" className="mr-1" />
        {t('inventory.list.receiveStock')}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setDialogType('out')}
        disabled={items.length === 0}
      >
        <Icon icon="solar:exit-line-duotone" className="mr-1" />
        {t('inventory.list.issueItems')}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setDialogType('adjustment')}
        disabled={items.length === 0}
      >
        <Icon icon="solar:pen-new-square-line-duotone" className="mr-1" />
        {t('inventory.list.adjustQuantity')}
      </Button>
      <Button asChild variant="default" size="sm">
        <Link to="/reception/inventory/create">
          <Icon icon="solar:add-circle-line-duotone" className="mr-1" />
          {t('inventory.list.addItem')}
        </Link>
      </Button>
      {dialogType && (
        <MovementFormDialog
          open={!!dialogType}
          onOpenChange={(open) => !open && setDialogType(null)}
          type={dialogType}
          items={items}
          isSaving={isSavingMovement}
          onSubmit={handleMovementSubmit}
        />
      )}
    </div>
  );
}
