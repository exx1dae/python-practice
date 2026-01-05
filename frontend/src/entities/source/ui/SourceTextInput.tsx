import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CopyTextarea } from "@/shared/ui/CopyTextarea";
import { type ChangeEvent } from "react";
const MAX_LIMIT = 1000;

type SourceTextInputProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
};

export const SourceTextInput = ({ value, onChange, error, disabled }: SourceTextInputProps) => {
  const length = value.length;

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = event.target.value;
    if (newValue.length <= MAX_LIMIT) {
      onChange(newValue);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full h-full">
      <CopyTextarea
        placeholder="Введите текст..."
        value={value}
        onChange={handleChange}
        disabled={disabled}
        textAreaClassName={cn("h-full", error && "border-red-500")}
      />
      <div className="flex justify-between items-center">
        <span className="text-red-500 text-sm">{error}</span>
        <span className="text-muted-foreground text-sm">
          {length} / {MAX_LIMIT}
        </span>
      </div>
    </div>
  );
};
