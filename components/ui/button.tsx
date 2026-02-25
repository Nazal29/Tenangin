import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "accent" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export function buttonStyles(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-500 active:translate-y-0.5",
    {
      "bg-emerald-700 text-white hover:bg-emerald-800 shadow-soft": variant === "primary",
      "border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50": variant === "outline",
      "bg-amber-400 text-amber-950 hover:bg-amber-300 shadow-soft": variant === "accent",
      "bg-transparent text-emerald-800 hover:bg-emerald-50": variant === "ghost",
      "h-9 px-4 text-sm": size === "sm",
      "h-11 px-5 text-sm md:text-base": size === "md",
      "h-12 px-6 text-base": size === "lg",
    },
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return <button className={cn(buttonStyles(variant, size), className)} {...props} />;
}
