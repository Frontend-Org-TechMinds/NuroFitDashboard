import { useState, useCallback } from 'react';
import type { JSX } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';
import { Button } from 'src/components/ui/button';
import { useTranslation } from 'react-i18next';

interface ConfirmDeleteOptions {
  title?: string;
  message?: string;
}

export interface UseConfirmDeleteReturn {
  confirmDelete: (opts?: ConfirmDeleteOptions) => Promise<boolean>;
  ConfirmDialog: () => JSX.Element;
}

export function useConfirmDelete(): UseConfirmDeleteReturn {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmDeleteOptions | null>(null);
  const [resolvePromise, setResolvePromise] = useState<((value: boolean) => void) | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const confirmDelete = useCallback((opts: ConfirmDeleteOptions = {}): Promise<boolean> => {
    return new Promise((resolve) => {
      setOptions({
        title: opts.title || t('common.confirmDelete.title'),
        message: opts.message || t('common.confirmDelete.message'),
      });
      setResolvePromise(() => resolve);
      setIsOpen(true);
    });
  }, [t]);

  const handleConfirm = useCallback(async () => {
    setIsProcessing(true);
    // Small delay to show processing state
    await new Promise((resolve) => setTimeout(resolve, 100));
    setIsOpen(false);
    setIsProcessing(false);
    if (resolvePromise) {
      resolvePromise(true);
      setResolvePromise(null);
    }
    setOptions(null);
  }, [resolvePromise]);

  const handleCancel = useCallback(() => {
    setIsOpen(false);
    setIsProcessing(false);
    if (resolvePromise) {
      resolvePromise(false);
      setResolvePromise(null);
    }
    setOptions(null);
  }, [resolvePromise]);

  const ConfirmDialog = useCallback((): JSX.Element => (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{options?.title || t('common.confirmDelete.title')}</DialogTitle>
          <DialogDescription>
            {options?.message || t('common.confirmDelete.message')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex justify-center gap-4 pt-4">
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={isProcessing}
          >
            {isProcessing ? t('common.actions.processing') : t('common.actions.delete')}
          </Button>
          <Button variant="outline" onClick={handleCancel} disabled={isProcessing}>
            {t('common.actions.cancel')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ), [isOpen, options, isProcessing, handleConfirm, handleCancel, t]);

  const result: UseConfirmDeleteReturn = {
    confirmDelete,
    ConfirmDialog,
  };
  
  return result;
}
