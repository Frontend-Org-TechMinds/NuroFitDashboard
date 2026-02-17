import { useState, useContext, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { ComplaintsProvider, ComplaintsContext } from 'src/context/complaintContext';
import {
  ComplaintForm,
  complaintToFormValues,
  type ComplaintFormValues,
} from 'src/components/complaints/ComplaintForm';

function EditComplaintInner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(ComplaintsContext);
  if (!ctx) throw new Error('EditComplaintInner must be used within ComplaintsProvider');
  const { complaints, updateComplaint } = ctx;
  const [isSaving, setIsSaving] = useState(false);

  const complaint = useMemo(() => complaints.find((c) => c.id === id), [complaints, id]);
  const defaultValues: ComplaintFormValues = complaint
    ? complaintToFormValues(complaint)
    : {
        source: 'patient',
        authorName: '',
        subject: '',
        description: '',
        status: 'open',
        priority: undefined,
        response: '',
      };

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('complaints.list.title'), to: '/admin/complaints' },
    { title: t('complaints.edit.title') },
  ];

  const handleSubmit = async (data: ComplaintFormValues) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await updateComplaint(id, {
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

  if (!complaint) {
    return (
      <>
        <BreadcrumbComp title={t('complaints.edit.title')} items={BCrumb} />
        <TitleCard title={t('complaints.edit.title')}>
          <p className="text-bodytext">{t('complaints.edit.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/admin/complaints">{t('complaints.edit.backToComplaints')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title={t('complaints.edit.title')} items={BCrumb} />
      <TitleCard title={t('complaints.edit.title')}>
        <ComplaintForm
          defaultValues={defaultValues}
          isEdit
          isSaving={isSaving}
          onCancel={() => navigate('/admin/complaints')}
          onSubmit={handleSubmit}
        />
      </TitleCard>
    </>
  );
}

export default function EditComplaint() {
  return (
    <ComplaintsProvider>
      <EditComplaintInner />
    </ComplaintsProvider>
  );
}
