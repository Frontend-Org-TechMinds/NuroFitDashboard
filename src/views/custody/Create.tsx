import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { CustodyProvider, CustodyContext } from 'src/context/custodyContext';
import { CustodyForm, type CustodyFormValues } from 'src/components/custody/CustodyForm';

const defaultValues: CustodyFormValues = {
  type: 'deposit',
  amount: 0,
  purpose: '',
  recipient: '',
};

function CreateCustodyInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(CustodyContext);
  if (!ctx) throw new Error('CreateCustodyInner must be used within CustodyProvider');
  const { addEntry } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('custody.list.title'), to: '/reception/custody' },
    { title: t('custody.add.title') },
  ];

  const handleSubmit = async (data: CustodyFormValues) => {
    setIsSaving(true);
    try {
      await addEntry({
        type: data.type,
        amount: data.amount,
        purpose: data.purpose,
        recipient: data.type === 'withdrawal' ? data.recipient || undefined : undefined,
        createdAt: new Date().toISOString(),
      });
      navigate('/reception/custody');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <BreadcrumbComp title={t('custody.add.title')} items={BCrumb} />
      <TitleCard title={t('custody.add.title')}>
        <CustodyForm
          defaultValues={defaultValues}
          isSaving={isSaving}
          onCancel={() => navigate('/reception/custody')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateCustody() {
  return (
    <CustodyProvider>
      <CreateCustodyInner />
    </CustodyProvider>
  );
}
