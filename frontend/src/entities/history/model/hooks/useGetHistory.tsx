import { useState, useEffect } from "react";
import { toast } from "sonner";
import { getHistory } from "../api";
import type { HistoryItem } from "../types";

export const useGetHistory = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setIsLoading(true);
        const data = await getHistory();
        setHistory(data);
      } catch (error) {
        console.error(error);
        toast.error("Не удалось загрузить историю");
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return { history, isLoading };
};
