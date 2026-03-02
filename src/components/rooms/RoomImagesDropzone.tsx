import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@iconify/react';
import { Label } from 'src/components/ui/label';
import { Input } from 'src/components/ui/input';
import { cn } from 'src/lib/utils';

interface RoomImagesDropzoneProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  className?: string;
}

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export function RoomImagesDropzone({
  value,
  onChange,
  disabled,
  className,
}: RoomImagesDropzoneProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files?.length || disabled) return;
      const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
      if (!imageFiles.length) return;
      const urls = await Promise.all(imageFiles.map(readFileAsDataUrl));
      onChange([...value, ...urls]);
    },
    [value, onChange, disabled]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    e.target.value = '';
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const removeAt = (index: number) => {
    const next = value.filter((_, i) => i !== index);
    onChange(next);
  };

  return (
    <div className={cn('space-y-3', className)}>
      <Label className="text-sm font-medium">
        {t('rooms.form.images.label')}
      </Label>
      <div
        role="button"
        tabIndex={0}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={cn(
          'flex min-h-[120px] w-full cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-primary bg-lightprimary p-4 transition-colors',
          !disabled && 'hover:bg-lightprimary/80',
          disabled && 'cursor-not-allowed opacity-60'
        )}
      >
        <Input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          disabled={disabled}
          onChange={onInputChange}
          className="hidden"
        />
        <Icon
          icon="solar:cloud-upload-outline"
          className="mb-2 h-8 w-8 text-ld"
          aria-hidden
        />
        <p className="text-center text-sm text-ld">
          {t('rooms.form.images.dropzoneHint')}
        </p>
      </div>
      {value.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-5">
          {value.map((url, index) => (
            <div
              key={`${url.slice(0, 40)}-${index}`}
              className="relative aspect-square overflow-hidden rounded-md border border-border bg-muted w-[200px] h-[200px]"
            >
              <img
                src={url}
                alt=""
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  removeAt(index);
                }}
                disabled={disabled}
                title={t('rooms.form.images.delete')}
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow hover:bg-destructive/90 disabled:opacity-50"
                aria-label={t('rooms.form.images.delete')}
              >
                <Icon icon="solar:trash-bin-2-outline" className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
