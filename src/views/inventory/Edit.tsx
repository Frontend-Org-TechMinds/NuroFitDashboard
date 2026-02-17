import { useState, useContext, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { InventoryProvider, InventoryContext } from 'src/context/inventoryContext';
import {
  InventoryForm,
  inventoryToFormValues,
  type InventoryFormValues,
} from 'src/components/inventory/InventoryForm';

function EditInventoryInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('EditInventoryInner must be used within InventoryProvider');
  const { items, updateItem } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const item = useMemo(() => items.find((i) => i.id === id), [items, id]);
  const defaultValues: InventoryFormValues = item
    ? inventoryToFormValues(item)
    : {
        name: '',
        code: '',
        category: '',
        quantity: 0,
        unit: '',
        minQuantity: 0,
      };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('inventory.list.title'), to: '/reception/inventory' },
    { title: t('inventory.edit.title') },
  ];

  const handleSubmit = async (data: InventoryFormValues) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await updateItem(id, {
        name: data.name,
        code: data.code,
        category: data.category || undefined,
        quantity: data.quantity,
        unit: data.unit,
        minQuantity: data.minQuantity,
      });
      navigate('/reception/inventory');
    } finally {
      setIsSaving(false);
    }
  };

  if (!item) {
    return (
      <>
        <BreadcrumbComp title={t('inventory.edit.title')} items={BCrumb} />
        <TitleCard title={t('inventory.edit.title')}>
          <p className="text-bodytext">{t('inventory.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/reception/inventory">{t('inventory.edit.backToList')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('inventory.edit.title')} items={BCrumb} />
      <TitleCard title={t('inventory.edit.title')}>
        <InventoryForm
          defaultValues={defaultValues}
          isEdit
          isSaving={isSaving}
          onCancel={() => navigate('/reception/inventory')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function EditInventory() {
  return (
    <InventoryProvider>
      <EditInventoryInner />
    </InventoryProvider>
  );
}
