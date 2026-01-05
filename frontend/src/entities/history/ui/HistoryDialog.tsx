import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HistoryList } from "./HistoryList";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

type HistoryDialogProps = {
  children?: ReactNode;
  className?: string;
};

export const HistoryDialog = ({ children, className }: HistoryDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className={cn("min-w-2xl", className)}>
        <DialogHeader>
          <DialogTitle>История</DialogTitle>
          <DialogDescription>
            В данном разделе можно посмотреть историю и выбрать из списка интересующий элемент.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-128 rounded-md pe-4">
          <HistoryList />
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
