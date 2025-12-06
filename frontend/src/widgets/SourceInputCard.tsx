import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type SourceInputCardProps = {
  className?: string;
};

export default function SourceInputCard(props: SourceInputCardProps) {
  const { className } = props;

  return (
    <Card className={cn("w-full max-w-2xl", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-muted-foreground" />
          <span className="text-lg font-semibold">Обработка текста</span>
        </CardTitle>
        <CardDescription>
          Введите текст или загрузите файл для обработки. Выберите нужные
          операции.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs defaultValue="text">
          <TabsList className="w-full mb-3">
            <TabsTrigger value="text">Текст</TabsTrigger>
            <TabsTrigger value="file">Файл</TabsTrigger>
            <TabsTrigger value="settings">Настройки</TabsTrigger>
          </TabsList>
          <TabsContent value="text">
            <div className="flex flex-col gap-2 text-end">
              <Textarea placeholder="Введите текст для обработки" />
              <span className="text-muted-foreground text-sm">
                1/1000 символов
              </span>
            </div>
          </TabsContent>
          <TabsContent value="file">
            <Input type="file" placeholder="Выберите файл для обработки" />
          </TabsContent>
          <TabsContent value="settings">
            <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
              <Checkbox
                id="toggle-2"
                defaultChecked
                className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
              />
              <div className="grid gap-1.5 font-normal">
                <p className="text-sm leading-none font-medium">
                  Enable notifications
                </p>
                <p className="text-muted-foreground text-sm">
                  You can enable or disable notifications at any time.
                </p>
              </div>
            </Label>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button>Обработать</Button>
      </CardFooter>
    </Card>
  );
}
