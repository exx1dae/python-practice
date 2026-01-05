import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { History, RefreshCcwIcon } from "lucide-react";

export const HistoryEmptyState = () => {
  return (
    <Empty className="from-muted/50 to-background h-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <History />
        </EmptyMedia>
        <EmptyTitle>История отстутствует</EmptyTitle>
        <EmptyDescription>История отстутствует, попробуйте обновить.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          <RefreshCcwIcon />
          Обновить
        </Button>
      </EmptyContent>
    </Empty>
  );
};
