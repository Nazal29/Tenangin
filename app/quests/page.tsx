import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Progress } from "@/components/ui/progress";
import { SectionTitle } from "@/components/ui/section-title";
import { questSeed } from "@/lib/mock-data";

export default function QuestsPage() {
  const done = questSeed.filter((item) => item.checked).length;
  const progress = Math.round((done / questSeed.length) * 100);

  return (
    <Container className="py-12">
      <SectionTitle
        badge="Quest"
        title="Quest Harian Biar Growth Lebih Seru"
        description="Selesaikan challenge kecil tiap hari buat bangun momentum."
      />

      <div className="mt-7 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[30px]">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-zinc-900">Checklist Hari Ini</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">+57 XP total</span>
          </div>
          <div className="space-y-2.5">
            {questSeed.map((quest, index) => (
              <label key={quest.id} className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white px-3 py-3">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700">
                  <input type="checkbox" defaultChecked={quest.checked} aria-label={`Checklist ${quest.title}`} />
                  {index + 1}. {quest.title}
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">+{quest.xp} XP</span>
              </label>
            ))}
          </div>
        </Card>

        <Card className="rounded-[30px]">
          <h3 className="text-xl font-extrabold text-zinc-900">Progress Minggu Ini</h3>
          <p className="mt-1 text-sm text-zinc-600">
            {done}/{questSeed.length} quest selesai
          </p>
          <div className="mt-3">
            <Progress value={progress} />
          </div>
          <div className="mt-5 space-y-2 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">
            <p className="font-semibold">Lencana yang bisa kamu unlock:</p>
            <p>🔥 7 Hari Konsisten</p>
            <p>📝 Jurnaling Warrior</p>
            <p>💧 Hydration Hero</p>
          </div>
        </Card>
      </div>
    </Container>
  );
}
