import { Toaster } from "@/components/ui/sonner";
import ChangeTheme from "@/features/change-theme";
import { cn } from "@/lib/utils";

type LayoutProps = {
  className?: string;
  children: React.ReactNode;
};

export default function Layout(props: LayoutProps) {
  const { className, children } = props;

  return (
    <div className={cn("min-h-screen w-full bg-muted/40 relative md:p-16 p-8", className)}>
      {children}
      <Toaster position="top-right" />
      <ChangeTheme className="absolute bottom-4 right-4" />
    </div>
  );
}
