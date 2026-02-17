import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { ReceiptsProvider, ReceiptsContext } from 'src/context/receiptContext';
import { ReceiptForm, type ReceiptFormValues } from 'src/components/receipts/ReceiptForm';

const defaultValues: ReceiptFormValues = {
  name: '',
  amount: 0,
  amountInLetters: '',
  numberOfSessions: 0,
};

function CreateReceiptInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(ReceiptsContext);
  if (!ctx) throw new Error('CreateReceiptInner must be used within ReceiptsProvider');
  const { addReceipt } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('receipts.list.title'), to: '/reception/receipts' },
    { title: t('receipts.add.title') },
  ];

  const handleSubmit = async (data: ReceiptFormValues) => {
    setIsSaving(true);
    try {
      await addReceipt({
        name: data.name,
        amount: data.amount,
        amountInLetters: data.amountInLetters,
        numberOfSessions: data.numberOfSessions,
        createdAt: new Date().toISOString(),
      });
      navigate('/reception/receipts');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <BreadcrumbComp title={t('receipts.add.title')} items={BCrumb} />
      <TitleCard title={t('receipts.add.title')}>
        <ReceiptForm
          defaultValues={defaultValues}
          isSaving={isSaving}
          onCancel={() => navigate('/reception/receipts')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateReceipt() {
  return (
    <ReceiptsProvider>
      <CreateReceiptInner />
    </ReceiptsProvider>
  );
}
