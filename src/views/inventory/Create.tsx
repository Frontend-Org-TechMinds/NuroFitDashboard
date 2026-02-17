import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { InventoryProvider, InventoryContext } from 'src/context/inventoryContext';
import { InventoryForm, type InventoryFormValues } from 'src/components/inventory/InventoryForm';

const defaultValues: InventoryFormValues = {
  name: '',
  code: '',
  category: '',
  quantity: 0,
  unit: '',
  minQuantity: 0,
};

function CreateInventoryInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('CreateInventoryInner must be used within InventoryProvider');
  const { addItem } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('inventory.list.title'), to: '/reception/inventory' },
    { title: t('inventory.add.title') },
  ];

  const handleSubmit = async (data: InventoryFormValues) => {
    setIsSaving(true);
    try {
      await addItem({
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

  return (
    <>
      <BreadcrumbComp title={t('inventory.add.title')} items={BCrumb} />
      <TitleCard title={t('inventory.add.title')}>
        <InventoryForm
          defaultValues={defaultValues}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/reception/inventory')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateInventory() {
  return (
    <InventoryProvider>
      <CreateInventoryInner />
    </InventoryProvider>
  );
}
