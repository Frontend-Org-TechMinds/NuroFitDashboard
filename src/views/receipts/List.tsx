import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ReceiptsProvider, ReceiptsContext } from 'src/context/receiptContext';
import { ReceiptsTable } from 'src/components/receipts/ReceiptsTable';
import { ReceiptFilters } from 'src/components/receipts/ReceiptFilters';

function ReceiptsListInner() {
  const { t } = useTranslation();
  const ctx = useContext(ReceiptsContext);
  if (!ctx) throw new Error('ReceiptsListInner must be used within ReceiptsProvider');
  const { receipts, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('receipts.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('receipts.list.title')} items={BCrumb} />
      <TitleCard title={t('receipts.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <ReceiptFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
            />
            <Button asChild>
              <Link to="/reception/receipts/create">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('receipts.list.issueReceipt')}
              </Link>
            </Button>
          </div>

          {error ? (
            <div className="p-4 border border-ld rounded-md text-error">
              {t('common.table.loading')}
            </div>
          ) : null}

          <div className="text-bodytext border rounded-md border-ld overflow-hidden">
            {loading ? (
              <div className="py-8 text-center text-bodytext">
                {t('common.table.loading')}
              </div>
            ) : (
              <ReceiptsTable
                receipts={receipts}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function ReceiptsList() {
  return (
    <ReceiptsProvider>
      <ReceiptsListInner />
    </ReceiptsProvider>
  );
}
