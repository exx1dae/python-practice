import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SourceTextInput } from "@/entities/source/ui/SourceTextInput";
import { SourceFileUpload } from "@/entities/source/ui/SourceFileUpload";
import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/ui/form";
import type { TProcessSchema } from "@/features/text-processing/model/schemas/process-schema";

export const SourceTabs = () => {
  const { control, watch } = useFormContext<TProcessSchema>();

  const text = watch("text");
  const file = watch("file");

  const isTextDisabled = Boolean(file);
  const isFileDisabled = Boolean(text);

  return (
    <Tabs defaultValue="text" className="flex flex-col w-full h-full">
      <TabsList className="w-full mb-3 grid grid-cols-2">
        <TabsTrigger value="text">Текст</TabsTrigger>
        <TabsTrigger value="file">Файл</TabsTrigger>
      </TabsList>

      <TabsContent value="text" className="h-full">
        <FormField
          control={control}
          name="text"
          render={({ field, fieldState }) => (
            <SourceTextInput
              value={field.value || ""}
              onChange={field.onChange}
              error={fieldState.error?.message}
              disabled={isTextDisabled}
            />
          )}
        />
      </TabsContent>

      <TabsContent value="file">
        <FormField
          control={control}
          name="file"
          render={({ field, fieldState }) => (
            <SourceFileUpload
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error?.message}
              disabled={isFileDisabled}
            />
          )}
        />
      </TabsContent>
    </Tabs>
  );
};
