import { useState, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';
import { ReceiptsContext } from 'src/context/receiptContext';
import { PatientsContext } from 'src/context/patientContext';
import { ReceiptForm, type ReceiptFormValues } from './ReceiptForm';

const defaultValues: ReceiptFormValues = {
  patientId: '',
  amount: 0,
  amountInLetters: '',
  numberOfSessions: 0,
};

interface ReceiptDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReceiptDialog({ open, onOpenChange }: ReceiptDialogProps) {
  const { t } = useTranslation();
  const receiptsCtx = useContext(ReceiptsContext);
  const patientsCtx = useContext(PatientsContext);
  const [isSaving, setIsSaving] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (open) setFormKey((k) => k + 1);
  }, [open]);

  const addReceipt = receiptsCtx?.addReceipt;
  const patients = patientsCtx?.patients ?? [];

  const handleSubmit = async (data: ReceiptFormValues) => {
    if (!addReceipt) return;
    const patient = patients.find((p) => p.id === data.patientId);
    const name = patient?.name ?? '';
    setIsSaving(true);
    try {
      await addReceipt({
        name,
        amount: data.amount,
        amountInLetters: data.amountInLetters,
        numberOfSessions: data.numberOfSessions,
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
          <DialogTitle>{t('receipts.add.title')}</DialogTitle>
        </DialogHeader>
        <ReceiptForm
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
