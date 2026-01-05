import type { SETTING_IDS } from "@/entities/setting/model/types";
import type { sourceType } from "@/entities/source";
import type { Statistics } from "@/entities/statistics";

export type TextResponse = {
  id: number;
  original_text: string;
  processed_text: string;
  createdAt: string;
  usedSettings: Record<SETTING_IDS, boolean>;
  sourceType: sourceType;
  statistics?: Statistics;
};
