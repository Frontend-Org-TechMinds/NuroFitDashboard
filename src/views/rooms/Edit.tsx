import { useState, useContext, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { RoomsProvider, RoomsContext } from 'src/context/roomContext';
import {
  RoomForm,
  roomToFormValues,
  type RoomFormValues,
} from 'src/components/rooms/RoomForm';

function EditRoomInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(RoomsContext);
  if (!ctx) throw new Error('EditRoomInner must be used within RoomsProvider');
  const { rooms, updateRoom } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const room = useMemo(() => rooms.find((r) => r.id === id), [rooms, id]);
  const defaultValues: RoomFormValues = room
    ? roomToFormValues(room)
    : {
        name: '',
        type: 'accommodation',
        bedCount: 0,
        capacity: 1,
        occupancyStatus: 'vacant',
        notes: '',
        images: [],
        partitions: [{ name: '' }],
      };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('rooms.list.title'), to: '/admin/rooms' },
    { title: t('rooms.edit.title') },
  ];

  const handleSubmit = async (data: RoomFormValues) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await updateRoom(id, {
        name: data.name,
        type: data.type,
        bedCount: data.bedCount,
        capacity: data.capacity,
        occupancyStatus: data.type === 'accommodation' ? data.occupancyStatus : undefined,
        notes: data.notes || undefined,
        images: data.images?.length ? data.images : undefined,
        partitions: data.partitions?.filter((p) => p.name.trim()).length
          ? data.partitions.filter((p) => p.name.trim()).map((p) => ({ name: p.name.trim() }))
          : undefined,
      });
      navigate('/admin/rooms');
    } finally {
      setIsSaving(false);
    }
  };

  if (!room) {
    return (
      <>
        <BreadcrumbComp title={t('rooms.edit.title')} items={BCrumb} />
        <TitleCard title={t('rooms.edit.title')}>
          <p className="text-bodytext">{t('rooms.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/admin/rooms">{t('rooms.edit.backToRooms')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('rooms.edit.title')} items={BCrumb} />
      <TitleCard title={t('rooms.edit.title')}>
        <RoomForm
          defaultValues={defaultValues}
          isEdit
          isSaving={isSaving}
          onCancel={() => navigate('/admin/rooms')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function EditRoom() {
  return (
    <RoomsProvider>
      <EditRoomInner />
    </RoomsProvider>
  );
}
