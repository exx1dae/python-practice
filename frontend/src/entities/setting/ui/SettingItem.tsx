import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { Setting } from "../model/types";

type SettingItemProps = Setting & {
  isChecked: boolean;
  onCheckedChange: (isCheked: boolean) => void;
};

export const SettingItem = ({
  id,
  title,
  description,
  isChecked,
  onCheckedChange,
}: SettingItemProps) => {
  return (
    <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
      <Checkbox
        id={id}
        checked={isChecked}
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
      />
      <div className="grid gap-1.5 font-normal">
        <p className="text-sm leading-none font-medium">{title}</p>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
    </Label>
  );
};
