import { cn } from "@/lib/utils";

export function Progress({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full rounded-full bg-emerald-100" aria-label="Progress">
      <div
        className={cn("h-2.5 rounded-full bg-amber-400 transition-all")}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}


