import { FormProvider, useForm } from "react-hook-form";
import { ProcessSchema, type TProcessSchema } from "../model/schemas/process-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { SettingCard } from "@/entities/setting";
import { SourceCard } from "@/entities/source";
import { processText, type TextRequest } from "../model/api";
import { SETTING_IDS } from "@/entities/setting/model/types";
import { ResultCard } from "@/entities/result";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Wand2, History } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { isAxiosError } from "axios";
import { HistoryDialog } from "@/entities/history";
import type { TextResponse } from "../model/types";

export const ProcessForm = () => {
  const [result, setResult] = useState<TextResponse | null>(null);
  const [isSubmiting, setIsSubmiting] = useState(false);
  const form = useForm<TProcessSchema>({
    resolver: zodResolver(ProcessSchema),
    defaultValues: {
      text: "",
      file: undefined,
      settings: [],
    },
    mode: "onSubmit",
  });

  const { watch } = form;
  const settings = watch("settings");
  const text = watch("text");
  const file = watch("file");

  const hasContent = (text && text.length > 0) || !!file;

  const isProcessButtonDisabled = isSubmiting || settings.length === 0 || !hasContent;

  const onSubmit = async (data: TProcessSchema) => {
    console.log("Form Data:", data);

    try {
      setIsSubmiting(true);

      const hasAiFeatures = data.settings.some((s) =>
        [SETTING_IDS.MINIMIZE, SETTING_IDS.SUMMATIZATION].includes(s)
      );
      toast.info(
        hasAiFeatures
          ? "Запускаем нейросети... Это может занять некоторое время."
          : "Обрабатываем текст..."
      );

      const settingsObj = Object.values(SETTING_IDS).reduce<Record<SETTING_IDS, boolean>>(
        (acc, settingId) => {
          // @ts-ignore
          acc[settingId] = data.settings.includes(settingId);
          return acc;
        },
        {} as Record<SETTING_IDS, boolean>
      );

      const formData = new FormData();

      formData.append("settings", JSON.stringify(settingsObj));

      if (data.text) {
        formData.append("text", data.text);
      }
      if (data.file) {
        formData.append("file", data.file);
      }

      const response = await processText(formData as TextRequest);

      setResult({ ...response });
      toast.success("Текст успешно обработан!");
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        const detail = error.response.data.detail;

        if (typeof detail === "string") {
          toast.error(detail);
        } else if (Array.isArray(detail)) {
          toast.error(detail[0]?.msg || "Ошибка валидации данных");
        } else {
          toast.error("Произошла ошибка на сервере");
        }
      } else {
        toast.error("Неизвестная ошибка! Попробуйте позже");
      }
      console.log(error);
    } finally {
      setIsSubmiting(false);
    }
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex flex-col gap-4 lg:flex lg:flex-row">
          <SourceCard
            className="lg:w-8/12 w-full"
            additionalSlot={
              <div className="flex gap-2 items-center">
                <HistoryDialog>
                  <Button size="icon" type="button" className="cursor-pointer">
                    <History />
                  </Button>
                </HistoryDialog>
                <Button
                  size="icon"
                  type="submit"
                  className="cursor-pointer"
                  disabled={isProcessButtonDisabled}
                >
                  {isSubmiting ? <Spinner /> : <Wand2 />}
                </Button>
              </div>
            }
          />
          <SettingCard className="lg:w-4/12 w-full" />
        </div>
        {isSubmiting && !result && <Skeleton className="w-full h-[150px]" />}
        {result && <ResultCard text={result.processed_text} statistics={result.statistics} />}
      </form>
    </FormProvider>
  );
};
