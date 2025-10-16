import { VicunaIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 text-primary font-bold font-headline",
        className
      )}
    >
      <VicunaIcon className="h-7 w-7" />
      <span className="text-xl">EcoRutas Puno</span>
    </div>
  );
}
