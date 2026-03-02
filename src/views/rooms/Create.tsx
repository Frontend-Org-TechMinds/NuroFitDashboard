import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { RoomsProvider, RoomsContext } from 'src/context/roomContext';
import { RoomForm, type RoomFormValues } from 'src/components/rooms/RoomForm';

const defaultValues: RoomFormValues = {
  name: '',
  type: 'accommodation',
  bedCount: 1,
  capacity: 1,
  occupancyStatus: 'vacant',
  notes: '',
  images: [],
  partitions: [{ name: '' }],
};

function CreateRoomInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(RoomsContext);
  if (!ctx) throw new Error('CreateRoomInner must be used within RoomsProvider');
  const { addRoom } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('rooms.list.title'), to: '/admin/rooms' },
    { title: t('rooms.add.title') },
  ];

  const handleSubmit = async (data: RoomFormValues) => {
    setIsSaving(true);
    try {
      await addRoom({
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

  return (
    <>
      <BreadcrumbComp title={t('rooms.add.title')} items={BCrumb} />
      <TitleCard title={t('rooms.add.title')}>
        <RoomForm
          defaultValues={defaultValues}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/admin/rooms')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateRoom() {
  return (
    <RoomsProvider>
      <CreateRoomInner />
    </RoomsProvider>
  );
}
