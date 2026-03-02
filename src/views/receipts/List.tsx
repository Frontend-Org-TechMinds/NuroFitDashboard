import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ReceiptsProvider, ReceiptsContext } from 'src/context/receiptContext';
import { PatientsProvider } from 'src/context/patientContext';
import { ReceiptsTable } from 'src/components/receipts/ReceiptsTable';
import { ReceiptFilters } from 'src/components/receipts/ReceiptFilters';
import { ReceiptDialog } from 'src/components/receipts/ReceiptDialog';

function ReceiptsListInner() {
  const { t } = useTranslation();
  const ctx = useContext(ReceiptsContext);
  if (!ctx) throw new Error('ReceiptsListInner must be used within ReceiptsProvider');
  const { receipts, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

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
            <Button onClick={() => setCreateDialogOpen(true)}>
              <Icon icon="solar:add-circle-line-duotone" />
              {t('receipts.list.issueReceipt')}
            </Button>
          </div>

          {error ? (
            <div className="p-4 border border-ld rounded-md text-error">
              {error.message}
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
        <ReceiptDialog
          open={createDialogOpen}
          onOpenChange={setCreateDialogOpen}
        />
      </TitleCard>
    </>
  );
}

export default function ReceiptsList() {
  return (
    <ReceiptsProvider>
      <PatientsProvider>
        <ReceiptsListInner />
      </PatientsProvider>
    </ReceiptsProvider>
  );
}
