import { MoodChart } from "@/components/charts/mood-chart";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const moodData = [
  { hari: "Sen", energi: 3 },
  { hari: "Sel", energi: 4 },
  { hari: "Rab", energi: 2 },
  { hari: "Kam", energi: 3 },
  { hari: "Jum", energi: 4 },
  { hari: "Sab", energi: 5 },
  { hari: "Min", energi: 4 },
];

const moodButtons = ["😄", "🙂", "😐", "😌", "😴"];

export default function MoodPage() {
  return (
    <Container className="py-12">
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[30px]">
          <Badge>Mood Tracker</Badge>
          <h1 className="mt-3 text-3xl font-extrabold text-zinc-900">Cek mood kamu tiap hari</h1>
          <p className="mt-2 text-sm text-zinc-600">Nggak perlu perfect. Konsisten catat 1 menit udah cukup banget.</p>
          <div className="mt-6">
            <MoodChart data={moodData} />
          </div>
          <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Insight aman: Energi kamu sempat turun di tengah minggu. Coba atur jam tidur lebih konsisten + break singkat.
          </p>
        </Card>

        <Card className="rounded-[30px] neo-card">
          <h2 className="text-2xl font-extrabold text-zinc-900">Mood Hari Ini</h2>
          <p className="mt-1 text-sm text-zinc-600">Pilih emoji yang paling menggambarkan kondisimu sekarang.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {moodButtons.map((emoji) => (
              <button
                key={emoji}
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-100 bg-white text-2xl transition hover:-translate-y-0.5 hover:border-emerald-300"
                aria-label={`Mood ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <label htmlFor="mood-note" className="mt-5 block text-sm font-semibold text-zinc-700">
            Catatan singkat
          </label>
          <textarea
            id="mood-note"
            className="mt-1 min-h-24 w-full rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm"
            placeholder="Hari ini rasanya..."
          />
          <button type="button" className="mt-4 h-11 w-full rounded-full bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
            Simpan Mood
          </button>
        </Card>
      </div>
    </Container>
  );
}
