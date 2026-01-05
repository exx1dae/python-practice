import { HistoryItemCard } from "./HistoryItemCard";
import { Spinner } from "@/components/ui/spinner";
import { useGetHistory } from "../model/hooks/useGetHistory";
import { HistoryEmptyState } from "./HistoryEmptyState";

export const HistoryList = () => {
  const { isLoading, history } = useGetHistory();

  if (isLoading) {
    return (
      <div className="flex justify-center p-4">
        <Spinner />
      </div>
    );
  }

  if (history.length === 0) {
    return <HistoryEmptyState />;
  }

  return (
    <ul className="space-y-4">
      {history.map((item) => (
        <HistoryItemCard key={item.id} item={item} />
      ))}
    </ul>
  );
};
