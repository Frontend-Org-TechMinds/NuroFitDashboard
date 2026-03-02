import { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import CardBox from 'src/components/shared/CardBox';
import { Button } from 'src/components/ui/button';
import { InventoryProvider, InventoryContext } from 'src/context/inventoryContext';
import { InventoryTable } from 'src/components/inventory/InventoryTable';
import { InventoryFilters, type InventoryStatusFilter } from 'src/components/inventory/InventoryFilters';
import { WarehouseQuickActions } from 'src/components/inventory/WarehouseQuickActions';
import { WarehouseMovementsTable } from 'src/components/inventory/WarehouseMovementsTable';

function InventoryListInner() {
  const { t } = useTranslation();
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('InventoryListInner must be used within InventoryProvider');
  const { items, movements, loading, error, deleteItem, recordMovement } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<InventoryStatusFilter>('all');
  const [isSavingMovement, setIsSavingMovement] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.category && set.add(i.category));
    return Array.from(set).sort();
  }, [items]);

  const categoryFilteredItems = useMemo(() => {
    if (categoryFilter === 'all') return items;
    return items.filter((i) => i.category === categoryFilter);
  }, [items, categoryFilter]);

  const lowStockCount = useMemo(
    () => items.filter((i) => i.minQuantity != null && i.quantity <= i.minQuantity).length,
    [items]
  );

  const handleRecordMovement = async (
    itemId: string,
    type: Parameters<typeof recordMovement>[1],
    quantityDelta: number,
    takenBy: string,
    reason?: string
  ) => {
    setIsSavingMovement(true);
    try {
      await recordMovement(itemId, type, quantityDelta, takenBy, reason);
    } finally {
      setIsSavingMovement(false);
    }
  };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('inventory.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('inventory.list.title')} items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <CardBox className="p-5 mb-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Icon icon="solar:box-line-duotone" className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-bodytext">{t('inventory.list.totalItems')}</p>
                <p className="text-2xl font-semibold">{items.length}</p>
              </div>
            </div>
          </CardBox>
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <CardBox className="p-5 mb-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-warning/10 text-warning">
                <Icon icon="solar:danger-triangle-line-duotone" className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-bodytext">{t('inventory.list.lowStockAlerts')}</p>
                <p className="text-2xl font-semibold">{lowStockCount}</p>
              </div>
            </div>
          </CardBox>
        </div>
      </div>

      <TitleCard title={t('inventory.list.title')}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <WarehouseQuickActions
              items={items}
              isSavingMovement={isSavingMovement}
              onRecordMovement={handleRecordMovement}
            />
            <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
              <InventoryFilters
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                categoryFilter={categoryFilter}
                onCategoryFilterChange={setCategoryFilter}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                categories={categories}
              />
              <Button asChild>
                <Link to="/reception/inventory/create">
                  <Icon icon="solar:add-circle-line-duotone" />
                  {t('inventory.list.addItem')}
                </Link>
              </Button>
            </div>
          </div>

          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {t('common.table.loading')}
            </div>
          )}
          <div className="text-bodytext border rounded-md border-ld overflow-hidden">
            {loading ? (
              <div className="py-8 text-center text-bodytext">
                {t('common.table.loading')}
              </div>
            ) : (
              <InventoryTable
                items={categoryFilteredItems}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onDelete={deleteItem}
              />
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">{t('inventory.list.recentMovements')}</h3>
            <WarehouseMovementsTable movements={movements} items={items} maxRows={15} />
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function InventoryList() {
  return (
    <InventoryProvider>
      <InventoryListInner />
    </InventoryProvider>
  );
}
