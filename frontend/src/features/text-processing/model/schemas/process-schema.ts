import { SETTING_IDS } from "@/entities/setting/model/types";
import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = [
  "text/plain",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const ProcessSchema = z
  .object({
    text: z.string().max(1000, { message: "Текст должен быть не более 1000 символов" }).optional(),

    file: z
      .instanceof(File)
      .refine((file) => file.size <= MAX_FILE_SIZE, `Размер файла не должен превышать 5MB.`)
      .refine(
        (file) => ACCEPTED_FILE_TYPES.includes(file.type),
        "Поддерживаются только форматы .txt, .pdf и .docx"
      )
      .optional(),

    settings: z.array(z.enum(SETTING_IDS)).min(1, { message: "Выберите хотя бы одну настройку" }),
  })
  .refine((data) => data.text?.length || data.file, {
    message: "Введите текст или загрузите файл",
    path: ["text", "file"],
  });

export type TProcessSchema = z.infer<typeof ProcessSchema>;
