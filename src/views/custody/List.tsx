import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { CustodyProvider, CustodyContext } from 'src/context/custodyContext';
import { CustodyTable } from 'src/components/custody/CustodyTable';
import { CustodyFilters } from 'src/components/custody/CustodyFilters';
import { CustodyDialog } from 'src/components/custody/CustodyDialog';
import type { CustodyEntry } from 'src/types/custody';

function CustodyListInner() {
  const { t } = useTranslation();
  const ctx = useContext(CustodyContext);
  if (!ctx) throw new Error('CustodyListInner must be used within CustodyProvider');
  const { entries, loading, error } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | CustodyEntry['type']>('all');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('reception') },
    { title: t('custody.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('custody.list.title')} items={BCrumb} />
      <TitleCard title={t('custody.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <CustodyFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
            />
            <Button onClick={() => setCreateDialogOpen(true)}>
              <Icon icon="solar:add-circle-line-duotone" />
              {t('custody.list.addEntry')}
            </Button>
          </div>
          {error && (
            <div className="p-4 border border-ld rounded-md text-error">
              {error.message}
            </div>
          )}
          <div className="text-bodytext overflow-hidden">
            {loading ? (
              <div className="py-8 text-center text-bodytext">
                {t('common.table.loading')}
              </div>
            ) : (
              <CustodyTable
                entries={entries}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
              />
            )}
          </div>
        </div>
        <CustodyDialog
          open={createDialogOpen}
          onOpenChange={setCreateDialogOpen}
        />
      </TitleCard>
    </>
  );
}

export default function CustodyList() {
  return (
    <CustodyProvider>
      <CustodyListInner />
    </CustodyProvider>
  );
}
