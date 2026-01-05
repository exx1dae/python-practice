import type { SETTING_IDS } from "@/entities/setting/model/types";

export type HistoryItem = {
  id: number;
  original_text: string;
  processed_text: string;
  created_at: string;
  source_type: "text" | "file";
  used_settings: Record<SETTING_IDS, boolean>;
};
