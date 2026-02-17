import React, { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { Label } from 'src/components/ui/label';
import { Input } from 'src/components/ui/input';

const ChatAiMsgSent = ({
  onSearchSubmit,
  onFileUpload,
}: {
  onSearchSubmit: (text: string) => void;
  onFileUpload?: (file: File) => void;
}) => {
  const [input, setInput] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    onSearchSubmit(input);
    setInput('');
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onFileUpload) {
      onFileUpload(file);
    }
  };
  return (
    <>
      <div className="p-6">
        <div className="relative">
          <Input
            className="w-full"
            required
            value={input}
            onChange={(e: { target: { value: React.SetStateAction<string> } }) =>
              setInput(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSend();
              }
            }}
          />
          <div className="absolute top-0.5 left-2" onClick={handleImageClick}>
            <Label
              className="!btn-circle-hover cursor-pointer !rounded-full group"
              htmlFor="dropzone-file"
            >
              <Icon
                icon="solar:gallery-outline"
                width={20}
                height={20}
                className="text-ld group-hover:text-primary dark:group-hover:text-primary"
              />
              <Input
                type="file"
                id="dropzone-file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </Label>
          </div>
          <div className="absolute top-1 right-1.5" onClick={handleSend}>
            <div className="rounded-full p-1.5 cursor-pointer bg-primary hover:bg-primaryemphasis">
              <Icon icon="solar:arrow-up-linear" width={18} height={18} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatAiMsgSent;
