import { useTranslation } from 'react-i18next';
import { Badge } from 'src/components/ui/badge';
import type { InventoryItem } from 'src/types/inventory';
import type { WarehouseMovement } from 'src/types/inventory';
import { format } from 'date-fns';

const typeKeys: Record<WarehouseMovement['type'], string> = {
  in: 'inventory.movement.typeIn',
  out: 'inventory.movement.typeOut',
  adjustment: 'inventory.movement.typeAdjustment',
};

interface WarehouseMovementsTableProps {
  movements: WarehouseMovement[];
  items: InventoryItem[];
  maxRows?: number;
}

export function WarehouseMovementsTable({
  movements,
  items,
  maxRows = 10,
}: WarehouseMovementsTableProps) {
  const { t } = useTranslation();
  const sorted = [...movements].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const rows = maxRows > 0 ? sorted.slice(0, maxRows) : sorted;

  const getItemName = (itemId: string) => items.find((i) => i.id === itemId)?.name ?? itemId;

  if (rows.length === 0) {
    return (
      <div className="py-6 text-center text-bodytext border rounded-md border-ld">
        {t('common.table.noData')}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border rounded-md border-ld">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-ld bg-muted/30">
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.date')}</th>
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.item')}</th>
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.type')}</th>
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.quantity')}</th>
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.takenBy')}</th>
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.reason')}</th>
            <th className="text-left font-semibold px-4 py-3">{t('inventory.movementsTable.balanceAfter')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border dark:divide-darkborder">
          {rows.map((m) => (
            <tr key={m.id}>
              <td className="py-2 px-4 whitespace-nowrap text-bodytext">
                {format(new Date(m.createdAt), 'PPP p')}
              </td>
              <td className="py-2 px-4 font-medium">{getItemName(m.itemId)}</td>
              <td className="py-2 px-4">
                <Badge
                  variant={
                    m.type === 'in' ? 'lightSuccess' : m.type === 'out' ? 'lightWarning' : 'secondary'
                  }
                >
                  {t(typeKeys[m.type])}
                </Badge>
              </td>
              <td className={`py-2 px-4 ${m.quantityDelta < 0 ? 'text-error' : ''}`}>
                {m.quantityDelta > 0 ? '+' : ''}
                {m.quantityDelta}
              </td>
              <td className="py-2 px-4 text-bodytext">{m.takenBy}</td>
              <td className="py-2 px-4 text-bodytext max-w-[140px] truncate">{m.reason ?? '—'}</td>
              <td className="py-2 px-4">{m.quantityAfter}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
