import type { SETTING_IDS } from "@/entities/setting/model/types";
import { api } from "@/shared/api/config";
import type { TextResponse } from "../types";

export interface TextRequest extends FormData {
  file?: File;
  text?: string;
  settings: Record<SETTING_IDS, boolean>;
}

export const processText = async (formData: TextRequest) => {
  const response = await api.post<TextResponse>("/api/process", formData);
  return response.data;
};
