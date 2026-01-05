import { api } from "@/shared/api/config";
import type { HistoryItem } from "../types";

export const getHistory = async () => {
  const response = await api.get<HistoryItem[]>("/api/history");
  return response.data;
};
