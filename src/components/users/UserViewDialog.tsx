import { useTranslation } from 'react-i18next';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';
import { Badge } from 'src/components/ui/badge';
import type { User } from 'src/types/admin';

interface UserViewDialogProps {
  user: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roleName: string;
}

export function UserViewDialog({
  user,
  open,
  onOpenChange,
  roleName,
}: UserViewDialogProps) {
  const { t } = useTranslation();

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t('users.view.title')}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div>
            <p className="text-sm font-medium text-ld">{t('users.form.displayName.label')}</p>
            <p className="text-bodytext dark:text-white">{user.displayName}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-ld">{t('users.form.email.label')}</p>
            <p className="text-bodytext dark:text-white">{user.email}</p>
          </div>
          {user.phoneNumber != null && user.phoneNumber !== '' && (
            <div>
              <p className="text-sm font-medium text-ld">{t('users.form.phoneNumber.label')}</p>
              <p className="text-bodytext dark:text-white">{user.phoneNumber}</p>
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-ld">{t('users.form.role.label')}</p>
            <p className="text-bodytext dark:text-white">{roleName}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-ld">{t('users.form.status.label')}</p>
            <div className="mt-1">
              {user.status === 'blocked' ? (
                <Badge className="bg-lighterror text-error">{t('users.form.status.blocked')}</Badge>
              ) : (
                <Badge className="bg-lightsuccess text-success">{t('users.form.status.active')}</Badge>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
