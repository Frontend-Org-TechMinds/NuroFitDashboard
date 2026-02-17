import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ComplaintsProvider, ComplaintsContext } from 'src/context/complaintContext';
import { ComplaintsTable } from 'src/components/complaints/ComplaintsTable';
import { ComplaintFilters } from 'src/components/complaints/ComplaintFilters';
import type { Complaint } from 'src/types/complaint';

function ComplaintsListInner() {
  const { t } = useTranslation();
  const ctx = useContext(ComplaintsContext);
  if (!ctx) throw new Error('ComplaintsListInner must be used within ComplaintsProvider');
  const { complaints, loading, error, updateComplaint, deleteComplaint } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | Complaint['source']>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | Complaint['status']>('all');

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('complaints.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('complaints.list.title')} items={BCrumb} />
      <TitleCard title={t('complaints.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <ComplaintFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
              sourceFilter={sourceFilter}
              onSourceFilterChange={setSourceFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
            <Button asChild>
              <Link to="/admin/complaints/create">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('complaints.list.addComplaint')}
              </Link>
            </Button>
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
              <ComplaintsTable
                complaints={complaints}
                sourceFilter={sourceFilter}
                onSourceFilterChange={setSourceFilter}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onUpdateStatus={(id, status) => updateComplaint(id, { status })}
                onDelete={deleteComplaint}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function ComplaintsList() {
  return (
    <ComplaintsProvider>
      <ComplaintsListInner />
    </ComplaintsProvider>
  );
}
