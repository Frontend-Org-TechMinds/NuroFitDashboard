import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { RoomsProvider, RoomsContext } from 'src/context/roomContext';
import { RoomsTable } from 'src/components/rooms/RoomsTable';
import { RoomFilters } from 'src/components/rooms/RoomFilters';
import type { Room } from 'src/types/room';

function RoomsListInner() {
  const { t } = useTranslation();
  const ctx = useContext(RoomsContext);
  if (!ctx) throw new Error('RoomsListInner must be used within RoomsProvider');
  const { rooms, loading, error, deleteRoom } = ctx;
  const [globalFilter, setGlobalFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | Room['type']>('all');

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('rooms.list.title') },
  ];

  return (
    <>
      <BreadcrumbComp title={t('rooms.list.title')} items={BCrumb} />
      <TitleCard title={t('rooms.list.title')}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <RoomFilters
              globalFilter={globalFilter}
              onGlobalFilterChange={setGlobalFilter}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
            />
            <Button asChild>
              <Link to="/admin/rooms/create">
                <Icon icon="solar:add-circle-line-duotone" />
                {t('rooms.list.addRoom')}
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
              <RoomsTable
                rooms={rooms}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onDelete={deleteRoom}
              />
            )}
          </div>
        </div>
      </TitleCard>
    </>
  );
}

export default function RoomsList() {
  return (
    <RoomsProvider>
      <RoomsListInner />
    </RoomsProvider>
  );
}
