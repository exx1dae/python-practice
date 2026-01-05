import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import type { HistoryItem } from "../model/types";
import type { SETTING_IDS } from "@/entities/setting/model/types";
import { SETTING_LABELS } from "@/entities/setting/model/constants";
import { FileText, Calendar, Copy, File, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CopyTextarea } from "@/shared/ui/CopyTextarea";

type HistoryItemCardProps = {
  item: HistoryItem;
};

export const HistoryItemCard = ({ item }: HistoryItemCardProps) => {
  const date = new Date(item.created_at).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  const activeSettings = Object.entries(item.used_settings || {})
    .filter(([_, isActive]) => isActive)
    .map(([key]) => key as SETTING_IDS);

  return (
    <Card>
      <CardHeader className="flex justify-between items-top">
        <div className="flex flex-col space-y-2">
          <CardTitle>Результат обработки №{item.id}</CardTitle>
          <CardDescription className="space-y-1">
            <div className="flex gap-2 items-center">
              <Calendar className="w-3 h-4" />
              {date}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              {item.source_type === "file" ? (
                <File className="w-3 h-4" />
              ) : (
                <FileText className="w-3 h-3" />
              )}
              <span>{item.source_type === "file" ? "Файл" : "Текст"}</span>
            </div>
          </CardDescription>
        </div>
        {activeSettings.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {activeSettings.map((settingId) => (
              <Badge key={settingId} variant="secondary" className="text-[10px] px-1.5 py-0">
                {SETTING_LABELS[settingId]}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <CopyTextarea label="Исходник" value={item.original_text} readonly />
        <Separator />
        <CopyTextarea label="Результат" value={item.processed_text} readonly />
      </CardContent>
    </Card>
  );
};
