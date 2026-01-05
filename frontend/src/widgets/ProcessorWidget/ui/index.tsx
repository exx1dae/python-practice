import { cn } from "@/lib/utils";
import { ProcessForm } from "@/features/text-processing";

type ProcessorWidgetProps = {
  className?: string;
};

export default function ProcessorWidget({ className }: ProcessorWidgetProps) {
  return (
    <div className={cn("w-full lg:w-9/12", className)}>
      <ProcessForm />
    </div>
  );
}
