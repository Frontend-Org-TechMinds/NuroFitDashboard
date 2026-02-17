import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { ComplaintsProvider, ComplaintsContext } from 'src/context/complaintContext';
import { ComplaintForm, type ComplaintFormValues } from 'src/components/complaints/ComplaintForm';

const defaultValues: ComplaintFormValues = {
  source: 'patient',
  authorName: '',
  subject: '',
  description: '',
  status: 'open',
  priority: undefined,
  response: '',
};

function CreateComplaintInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ctx = useContext(ComplaintsContext);
  if (!ctx) throw new Error('CreateComplaintInner must be used within ComplaintsProvider');
  const { addComplaint } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('complaints.list.title'), to: '/admin/complaints' },
    { title: t('complaints.add.title') },
  ];

  const handleSubmit = async (data: ComplaintFormValues) => {
    setIsSaving(true);
    try {
      await addComplaint({
        source: data.source,
        authorName: data.authorName,
        subject: data.subject,
        description: data.description,
        status: data.status,
        priority: data.priority,
        response: data.response || undefined,
      });
      navigate('/admin/complaints');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <BreadcrumbComp title={t('complaints.add.title')} items={BCrumb} />
      <TitleCard title={t('complaints.add.title')}>
        <ComplaintForm
          defaultValues={defaultValues}
          isEdit={false}
          isSaving={isSaving}
          onCancel={() => navigate('/admin/complaints')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function CreateComplaint() {
  return (
    <ComplaintsProvider>
      <CreateComplaintInner />
    </ComplaintsProvider>
  );
}
