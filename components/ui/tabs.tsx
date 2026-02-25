import Link from "next/link";
import { cn } from "@/lib/utils";

export function Tabs({
  items,
  active,
}: {
  items: Array<{ href: string; label: string }>;
  active: string;
}) {
  return (
    <div className="inline-flex rounded-2xl border border-emerald-100 bg-white p-1.5 shadow-card">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "rounded-xl px-3 py-1.5 text-sm font-semibold text-zinc-600",
            active === item.href && "bg-emerald-100 text-emerald-800",
          )}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}


