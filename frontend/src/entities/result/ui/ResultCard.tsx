import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { Statistics } from "@/entities/statistics";
import { StatisticsChart } from "@/entities/statistics/ui/StatisticsChart";
import { cn } from "@/lib/utils";
import { CopyTextarea } from "@/shared/ui/CopyTextarea";
import { BarChart3, SquareCheck } from "lucide-react";

type ResultCardProps = {
  className?: string;
  text: string;
  statistics?: Statistics;
};

export const ResultCard = ({ className, text, statistics }: ResultCardProps) => {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SquareCheck className="w-4 h-4 text-muted-foreground" />
          <span className="text-lg font-semibold">Результат</span>
        </CardTitle>
        <CardDescription>Результат обработки.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Tabs defaultValue="result" className="w-full">
          <TabsList className={cn("w-full", statistics && "grid grid-cols-2")}>
            <TabsTrigger value="result">Результат</TabsTrigger>
            {statistics && (
              <TabsTrigger value="statistics" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Статистика
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="result" className="mt-4">
            <CopyTextarea value={text} readOnly textAreaClassName="min-h-[200px]" />
          </TabsContent>

          {statistics && (
            <TabsContent value="statistics" className="mt-4">
              <StatisticsChart statistics={statistics} />
            </TabsContent>
          )}
        </Tabs>
      </CardContent>
    </Card>
  );
};
