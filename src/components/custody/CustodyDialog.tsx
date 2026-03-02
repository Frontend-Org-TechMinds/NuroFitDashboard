import { useState, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';
import { CustodyContext } from 'src/context/custodyContext';
import { CustodyForm, type CustodyFormValues } from './CustodyForm';

const defaultValues: CustodyFormValues = {
  type: 'deposit',
  amount: 0,
  purpose: '',
  recipient: '',
};

interface CustodyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CustodyDialog({ open, onOpenChange }: CustodyDialogProps) {
  const { t } = useTranslation();
  const custodyCtx = useContext(CustodyContext);
  const [isSaving, setIsSaving] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const addEntry = custodyCtx?.addEntry;

  useEffect(() => {
    if (open) setFormKey((k) => k + 1);
  }, [open]);

  const handleSubmit = async (data: CustodyFormValues) => {
    if (!addEntry) return;
    setIsSaving(true);
    try {
      await addEntry({
        type: data.type,
        amount: data.amount,
        purpose: data.purpose,
        recipient: data.type === 'withdrawal' ? data.recipient || undefined : undefined,
        createdAt: new Date().toISOString(),
      });
      onOpenChange(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t('custody.add.title')}</DialogTitle>
        </DialogHeader>
        <CustodyForm
          key={formKey}
          defaultValues={defaultValues}
          isSaving={isSaving}
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}
