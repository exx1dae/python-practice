import { Dropzone, DropzoneContent, DropzoneEmptyState } from "@/components/ui/shadcn-io/dropzone";

type SourceFileUploadProps = {
  value?: File;
  onChange: (file: File | undefined) => void;
  error?: string;
  disabled?: boolean;
};

export const SourceFileUpload = ({ value, onChange, error, disabled }: SourceFileUploadProps) => {
  const handleDrop = (files: File[]) => {
    if (files.length > 0) {
      onChange(files[0]);
    }
  };

  const filesArray = value ? [value] : undefined;

  return (
    <div className="flex flex-col gap-2 h-full">
      <Dropzone
        maxSize={1024 * 1024 * 5} // 5MB
        minSize={0}
        onDrop={handleDrop}
        onError={console.error}
        src={filesArray}
        className="flex-1 resize-none"
        disabled={disabled}
      >
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};
