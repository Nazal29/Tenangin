import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { questSeed } from "@/lib/mock-data";
import { YouthFigure } from "@/components/illustrations/youth-figure";

const moodRow = ["😄", "🙂", "😐", "😌", "🤔"];

export function HeroScene() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute -left-8 -top-6 h-28 w-28 rounded-full bg-emerald-200/40 blur-2xl" />
      <div className="pointer-events-none absolute -right-2 top-10 h-32 w-32 rounded-full bg-amber-200/40 blur-2xl" />

      <div className="grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
        <Card className="neo-card sm:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xl font-bold text-zinc-900">Halo, Alex! 👋</p>
              <p className="text-sm font-semibold text-emerald-800">Level 6 • Mental Warrior</p>
            </div>
            <Badge className="bg-amber-100 text-amber-800">🏆 +40 XP</Badge>
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">420 / 600 XP</p>
          <Progress value={70} />
        </Card>

        <Card className="neo-card">
          <p className="text-lg font-bold text-zinc-900">Mood Hari Ini</p>
          <div className="mt-2 flex flex-wrap gap-1 text-2xl">
            {moodRow.map((item) => (
              <span key={item} className="inline-flex rounded-xl bg-emerald-50 px-2 py-1">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">Happy 😄</p>
        </Card>

        <Card className="neo-card">
          <p className="text-lg font-bold text-zinc-900">Quest Harian</p>
          <ul className="mt-2 space-y-2 text-sm">
            {questSeed.slice(0, 3).map((quest, index) => (
              <li key={quest.id} className="flex items-center justify-between gap-2 rounded-xl bg-zinc-50 px-2.5 py-2">
                <span className="truncate text-zinc-700">
                  {index + 1}. {quest.title}
                </span>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">+{quest.xp} XP</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="pointer-events-none absolute -bottom-16 right-0 hidden h-56 w-56 animate-float rounded-[36px] border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-2 shadow-soft lg:block">
        <YouthFigure />
        <div className="absolute left-2 top-2 rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900">🏅 Award</div>
      </div>
    </div>
  );
}
