import { Badge } from "@/components/ui/badge";

export function SectionTitle({
  badge,
  title,
  description,
  align = "left",
}: {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
      {badge ? <Badge>{badge}</Badge> : null}
      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-zinc-900 md:text-4xl">{title}</h2>
      {description ? <p className="mt-2 text-sm leading-relaxed text-zinc-600 md:text-base">{description}</p> : null}
    </div>
  );
}
