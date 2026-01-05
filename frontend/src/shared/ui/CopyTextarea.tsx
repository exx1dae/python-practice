import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import type { TextareaHTMLAttributes } from "react";
import { useCopy } from "../hooks/useCopy";
import { Label } from "@/components/ui/label";
import { v4 } from "uuid";

interface CopyTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  textAreaClassName?: string;
  readonly?: boolean;
  disabled?: boolean;
  label?: string;
}

export const CopyTextarea = ({
  textAreaClassName,
  className,
  value,
  label,
  ...props
}: CopyTextareaProps) => {
  const { isCopied, handleCopy } = useCopy();
  const id = v4();
  return (
    <div className={cn("space-y-3 h-full", className)}>
      {label && <Label htmlFor={id}>{label}</Label>}
      <div className={cn("relative h-full", className)}>
        <Textarea id={id} value={value} className={cn("pe-10", textAreaClassName)} {...props} />
        <Button
          size="icon"
          variant="ghost"
          className="absolute cursor-pointer top-2 right-2 h-8 w-8 text-muted-foreground hover:text-foreground bg-background/30 backdrop-blur-sm hover:bg-muted"
          onClick={() => handleCopy(String(value))}
          title="Копировать"
          type="button"
          disabled={(value as string).length === 0}
        >
          {isCopied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
};
