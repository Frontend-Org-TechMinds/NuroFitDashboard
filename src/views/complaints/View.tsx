import { useContext, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import TitleCard from 'src/components/shared/TitleBorderCard';
import { Button } from 'src/components/ui/button';
import { Badge } from 'src/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';
import { ComplaintsProvider, ComplaintsContext } from 'src/context/complaintContext';
import type { Complaint } from 'src/types/complaint';

const sourceLabels: Record<Complaint['source'], string> = {
  patient: 'complaints.list.sourcePatient',
  staff: 'complaints.list.sourceStaff',
  doctor: 'complaints.list.sourceDoctor',
};
const statusLabels: Record<Complaint['status'], string> = {
  open: 'complaints.list.statusOpen',
  in_progress: 'complaints.list.statusInProgress',
  resolved: 'complaints.list.statusResolved',
  closed: 'complaints.list.statusClosed',
};
const priorityLabels: Record<NonNullable<Complaint['priority']>, string> = {
  low: 'complaints.form.priority.low',
  medium: 'complaints.form.priority.medium',
  high: 'complaints.form.priority.high',
};

function formatDate(iso?: string) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

function ComplaintViewInner() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const ctx = useContext(ComplaintsContext);
  if (!ctx) throw new Error('ComplaintViewInner must be used within ComplaintsProvider');
  const { complaints, updateComplaint } = ctx;

  const complaint = useMemo(() => complaints.find((c) => c.id === id), [complaints, id]);

  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [dialogStatus, setDialogStatus] = useState<Complaint['status']>('open');
  const [statusSaving, setStatusSaving] = useState(false);

  const BCrumb = [
    { to: '/', title: t('home') },
    { title: t('admin') },
    { title: t('complaints.list.title'), to: '/admin/complaints' },
    { title: complaint?.subject ?? t('complaints.view.title') },
  ];

  if (!complaint) {
    return (
      <>
        <BreadcrumbComp title={t('complaints.view.title')} items={BCrumb} />
        <TitleCard title={t('complaints.view.title')}>
          <p className="text-bodytext">{t('complaints.view.notFound')}</p>
          <Button asChild className="mt-4">
            <Link to="/admin/complaints">{t('complaints.view.backToComplaints')}</Link>
          </Button>
        </TitleCard>
      </>
    );
  }

  const hasResponse = complaint.response != null && complaint.response.trim() !== '';

  const openStatusDialog = () => {
    setDialogStatus(complaint.status);
    setStatusDialogOpen(true);
  };

  const handleStatusSave = async () => {
    setStatusSaving(true);
    try {
      await updateComplaint(complaint.id, { status: dialogStatus });
      setStatusDialogOpen(false);
    } finally {
      setStatusSaving(false);
    }
  };

  return (
    <>
      <BreadcrumbComp title={complaint.subject} items={BCrumb} />
      <div className="space-y-6">
        {/* Header */}
        <div className="rounded-xl border border-border dark:border-darkborder bg-muted/30 dark:bg-darkgray/50 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-bodytext dark:text-white">
                {complaint.subject}
              </h1>
              <p className="mt-1 text-sm text-ld">
                {t('complaints.form.authorName.label')}: {complaint.authorName}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="secondary">{t(sourceLabels[complaint.source])}</Badge>
                <Badge
                  variant={
                    complaint.status === 'resolved' || complaint.status === 'closed'
                      ? 'lightSuccess'
                      : complaint.status === 'in_progress'
                        ? 'lightWarning'
                        : 'default'
                  }
                >
                  {t(statusLabels[complaint.status])}
                </Badge>
                {complaint.priority && (
                  <Badge variant="outline">{t(priorityLabels[complaint.priority])}</Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={openStatusDialog}>
                <Icon icon="solar:refresh-line-duotone" className="mr-2 h-4 w-4" />
                {t('complaints.table.updateStatus')}
              </Button>
              <Button asChild variant="outline">
                <Link to={`/admin/complaints/${complaint.id}/edit`}>
                  <Icon icon="solar:pen-new-square-line-duotone" className="mr-2 h-4 w-4" />
                  {t('common.actions.edit')}
                </Link>
              </Button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-ld">
            <span>
              {t('complaints.view.submittedAt')}: {formatDate(complaint.createdAt)}
            </span>
            {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
              <span>
                {t('complaints.view.updatedAt')}: {formatDate(complaint.updatedAt)}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <TitleCard title={t('complaints.view.description')}>
          <p className="whitespace-pre-wrap text-bodytext dark:text-white">
            {complaint.description}
          </p>
        </TitleCard>

        {/* Response */}
        <TitleCard title={t('complaints.view.response')}>
          {hasResponse ? (
            <p className="whitespace-pre-wrap text-bodytext dark:text-white">
              {complaint.response}
            </p>
          ) : (
            <p className="text-bodytext">{t('complaints.view.noResponse')}</p>
          )}
        </TitleCard>
      </div>

      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t('complaints.updateStatus.title')}</DialogTitle>
            <DialogDescription>{t('complaints.updateStatus.description')}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">{t('complaints.form.status.label')}</label>
              <Select
                value={dialogStatus}
                onValueChange={(v) => setDialogStatus(v as Complaint['status'])}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t('complaints.form.status.placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">{t('complaints.list.statusOpen')}</SelectItem>
                  <SelectItem value="in_progress">{t('complaints.list.statusInProgress')}</SelectItem>
                  <SelectItem value="resolved">{t('complaints.list.statusResolved')}</SelectItem>
                  <SelectItem value="closed">{t('complaints.list.statusClosed')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setStatusDialogOpen(false)}
              disabled={statusSaving}
            >
              {t('common.actions.cancel')}
            </Button>
            <Button onClick={handleStatusSave} disabled={statusSaving}>
              {statusSaving ? t('common.actions.saving') : t('complaints.updateStatus.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function ComplaintView() {
  return (
    <ComplaintsProvider>
      <ComplaintViewInner />
    </ComplaintsProvider>
  );
}
