import { useContext, useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { Badge } from 'src/components/ui/badge';
import { RoomsProvider, RoomsContext } from 'src/context/roomContext';
import type { Room } from 'src/types/room';

function SuiteViewInner() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(RoomsContext);
  if (!ctx) throw new Error('SuiteViewInner must be used within RoomsProvider');
  const { rooms } = ctx;

  const room = useMemo(() => rooms.find((r) => r.id === id), [rooms, id]);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('rooms.list.title'), to: '/admin/rooms' },
    { title: room?.name ?? t('rooms.view.title') },
  ];

  if (!room) {
    return (
      <>
        <BreadcrumbComp title={t('rooms.view.title')} items={BCrumb} />
        <TitleCard title={t('rooms.view.title')}>
          <p className="text-bodytext">{t('rooms.view.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/admin/rooms">{t('rooms.view.backToRooms')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  const images = room.images ?? [];
  const partitions = room.partitions ?? [];
  const hasNotes = room.notes != null && room.notes.trim() !== '';

  return (
    <>
      <BreadcrumbComp title={room.name} items={BCrumb} />
      <div className="space-y-6">
        {/* Hero / header */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-lightprimary/50 to-primary/5 dark:from-primary/20 dark:via-darkprimary/30 dark:to-primary/10 border border-border dark:border-darkborder">
          {images.length > 0 ? (
            <div className="aspect-[21/8] w-full">
              <img
                src={images[0]}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          ) : (
            <div className="flex aspect-[21/8] w-full items-center justify-center">
              <Icon
                icon="solar:sofa-2-line-duotone"
                className="h-24 w-24 text-ld opacity-60"
              />
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-md dark:text-white">
                {room.name}
              </h1>
              <Badge
                className="mt-2 bg-white/90 text-primary dark:bg-dark/90 dark:text-primary"
                variant="secondary"
              >
                {room.type === 'accommodation'
                  ? t('rooms.list.typeAccommodation')
                  : t('rooms.list.typeSession')}
              </Badge>
            </div>
            <Button asChild variant="secondary" className="shadow-md">
              <Link to={`/admin/rooms/${room.id}/edit`}>
                <Icon icon="solar:pen-new-square-line-duotone" className="mr-2 h-4 w-4" />
                {t('common.actions.edit')}
              </Link>
            </Button>
          </div>
        </div>

        {/* Details cards */}
        <TitleCard title={t('rooms.view.details')}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border dark:border-darkborder bg-muted/30 dark:bg-darkgray/50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-ld">
                {t('rooms.table.type')}
              </p>
              <p className="mt-1 font-medium text-bodytext dark:text-white">
                {room.type === 'accommodation'
                  ? t('rooms.list.typeAccommodation')
                  : t('rooms.list.typeSession')}
              </p>
            </div>
            <div className="rounded-lg border border-border dark:border-darkborder bg-muted/30 dark:bg-darkgray/50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-ld">
                {t('rooms.table.beds')}
              </p>
              <p className="mt-1 font-semibold tabular-nums text-bodytext dark:text-white">
                {room.bedCount ?? 0}
              </p>
            </div>
            <div className="rounded-lg border border-border dark:border-darkborder bg-muted/30 dark:bg-darkgray/50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-ld">
                {t('rooms.table.capacity')}
              </p>
              <p className="mt-1 font-semibold tabular-nums text-bodytext dark:text-white">
                {room.capacity}
              </p>
            </div>
            {room.type === 'accommodation' && room.occupancyStatus && (
              <div className="rounded-lg border border-border dark:border-darkborder bg-muted/30 dark:bg-darkgray/50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-ld">
                  {t('rooms.table.occupancy')}
                </p>
                <p className="mt-1 font-medium text-bodytext dark:text-white">
                  {room.occupancyStatus === 'vacant'
                    ? t('rooms.form.occupancyStatus.vacant')
                    : room.occupancyStatus === 'occupied'
                      ? t('rooms.form.occupancyStatus.occupied')
                      : t('rooms.form.occupancyStatus.partial')}
                </p>
              </div>
            )}
          </div>
        </TitleCard>

        {/* Partitions */}
        <TitleCard title={t('rooms.view.partitions')}>
          {partitions.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {partitions.map((p, i) => (
                <li key={i}>
                  <span className="inline-flex items-center rounded-full bg-primary/10 dark:bg-primary/20 px-4 py-2 text-sm font-medium text-primary dark:text-white">
                    <Icon icon="solar:widget-4-line-duotone" className="mr-2 h-4 w-4" />
                    {p.name}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-bodytext">{t('rooms.view.noPartitions')}</p>
          )}
        </TitleCard>

        {/* Notes */}
        <TitleCard title={t('rooms.view.notes')}>
          {hasNotes ? (
            <p className="text-bodytext whitespace-pre-wrap dark:text-white">{room.notes}</p>
          ) : (
            <p className="text-bodytext">{t('rooms.view.noNotes')}</p>
          )}
        </TitleCard>

        {/* Gallery */}
        <TitleCard title={t('rooms.view.gallery')}>
          {images.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {images.map((url, i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-lg border border-border dark:border-darkborder bg-muted"
                >
                  <img
                    src={url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-bodytext">{t('rooms.view.noImages')}</p>
          )}
        </TitleCard>
      </div>
    </>
  );
}

export default function SuiteView() {
  return (
    <RoomsProvider>
      <SuiteViewInner />
    </RoomsProvider>
  );
}
