import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { SourceTabs } from "./SourceTabs";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SourceCardProps = {
  className?: string;
  additionalSlot?: ReactNode;
};

export const SourceCard = ({ className, additionalSlot }: SourceCardProps) => {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row justify-between items-center">
        <div className="space-y-2">
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-muted-foreground" />
            <span className="text-lg font-semibold">Обработка текста</span>
          </CardTitle>
          <CardDescription>Введите текст или загрузите файл для обработки.</CardDescription>
        </div>
        {additionalSlot}
      </CardHeader>
      <CardContent className="space-y-3 h-full">
        <SourceTabs />
      </CardContent>
    </Card>
  );
};
