import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Tabs } from "@/components/ui/tabs";

const sampleHistory = [
  { id: 1, type: "ANXIETY", score: 10, category: "Sedang", date: "20 Feb 2026" },
  { id: 2, type: "STRESS", score: 8, category: "Rendah", date: "18 Feb 2026" },
  { id: 3, type: "BURNOUT", score: 14, category: "Sedang", date: "14 Feb 2026" },
];

export default function TestsHistoryPage() {
  return (
    <Container className="py-12">
      <Tabs
        active="/tests/history"
        items={[
          { href: "/tests", label: "List Tes" },
          { href: "/tests/history", label: "Riwayat" },
        ]}
      />

      <h1 className="mt-4 text-3xl font-extrabold text-zinc-900">Riwayat Tes</h1>
      <p className="mt-1 text-sm text-zinc-600">Ini contoh riwayat screening ringan untuk versi lomba.</p>

      <div className="mt-6 space-y-3">
        {sampleHistory.map((item) => (
          <Card key={item.id} className="rounded-2xl">
            <div className="flex items-center justify-between gap-2">
              <p className="font-bold text-zinc-900">{item.type}</p>
              <p className="text-xs text-zinc-500">{item.date}</p>
            </div>
            <p className="mt-1 text-sm text-zinc-700">Skor: {item.score}</p>
            <p className="text-sm font-semibold text-emerald-700">Kategori: {item.category}</p>
          </Card>
        ))}
      </div>

      <Link href="/tests" className={`${buttonStyles("outline", "md")} mt-6`}>
        Kembali ke List Tes
      </Link>
    </Container>
  );
}
