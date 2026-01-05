import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SettingList } from "./SettingList";
import type { TProcessSchema } from "@/features/text-processing/model/schemas/process-schema";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Settings } from "lucide-react";

type SettingCard = {
  className?: string;
};

export const SettingCard = ({ className }: SettingCard) => {
  const { watch, setValue } = useFormContext<TProcessSchema>();

  const selectedSettings = watch("settings");

  const handleSettingChange = (id: string, checked: boolean) => {
    const current = selectedSettings || [];
    if (checked) {
      setValue("settings", [...current, id]);
    } else {
      setValue(
        "settings",
        current.filter((item) => item !== id)
      );
    }
  };

  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-4 h-4 text-muted-foreground" />
          <span className="text-lg font-semibold">Настройки</span>
        </CardTitle>
        <CardDescription>Выберите желаемые настройки.</CardDescription>
      </CardHeader>
      <CardContent>
        <SettingList onSelectionChange={handleSettingChange} selectedIds={selectedSettings} />
      </CardContent>
    </Card>
  );
};
