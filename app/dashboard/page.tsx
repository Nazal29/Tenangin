import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Progress } from "@/components/ui/progress";

export default function DashboardPage() {
  return (
    <Container className="py-12">
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[30px]">
          <Badge>Dashboard</Badge>
          <h1 className="mt-3 text-4xl font-extrabold text-zinc-900">Hi, Alex! Progress kamu keren hari ini ✨</h1>
          <p className="mt-2 text-sm text-zinc-600">Pelan-pelan, tapi jelas arahnya. Fokus ke langkah kecil yang konsisten.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-emerald-50 p-3">
              <p className="text-xs text-zinc-600">Mood Minggu Ini</p>
              <p className="text-xl font-bold text-zinc-900">🙂 Stabil</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-3">
              <p className="text-xs text-zinc-600">XP</p>
              <p className="text-xl font-bold text-zinc-900">420</p>
            </div>
            <div className="rounded-2xl bg-lime-50 p-3">
              <p className="text-xs text-zinc-600">Level</p>
              <p className="text-xl font-bold text-zinc-900">6</p>
            </div>
            <div className="rounded-2xl bg-orange-50 p-3">
              <p className="text-xs text-zinc-600">Streak</p>
              <p className="text-xl font-bold text-zinc-900">7 Hari</p>
            </div>
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">Progress ke level berikutnya</p>
          <Progress value={70} />
        </Card>

        <Card className="rounded-[30px] bg-gradient-to-br from-emerald-800 to-emerald-950 text-white">
          <p className="text-sm font-semibold text-emerald-200">Rekomendasi Hari Ini</p>
          <h2 className="mt-2 text-2xl font-extrabold">Coba latihan napas 2 menit dulu</h2>
          <p className="mt-2 text-sm text-emerald-100">Bagus banget buat reset pikiran sebelum lanjut tugas.</p>
          <div className="mt-5 grid gap-2">
            <Link href="/chat" className={buttonStyles("accent", "md")}>
              Mulai di Teman Tenang
            </Link>
            <Link href="/quests" className={buttonStyles("outline", "md")}>
              Lihat Quest Harian
            </Link>
          </div>
          <p className="mt-5 text-xs text-emerald-200">Disclaimer: Tenang Aja bukan pengganti psikolog/dokter.</p>
        </Card>
      </div>
    </Container>
  );
}

