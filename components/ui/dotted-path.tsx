import { cn } from "@/lib/utils";

export function DottedPath({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 620 90"
      fill="none"
      aria-hidden
      className={cn("h-16 w-full text-emerald-300/90", className)}
      preserveAspectRatio="none"
    >
      <path
        d="M10 45 C 120 5, 220 85, 310 45 C 400 5, 500 85, 610 45"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 10"
      />
      <path d="M598 40 L612 45 L598 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
