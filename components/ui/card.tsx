import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-emerald-100/80 bg-white/90 p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft",
        className,
      )}
      {...props}
    />
  );
}


