import Link from "next/link";

import { HeroScene } from "@/components/illustrations/hero-scene";
import { RobotBuddy } from "@/components/illustrations/robot-buddy";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { DottedPath } from "@/components/ui/dotted-path";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionTitle } from "@/components/ui/section-title";
import { articleSeed, communitySeed, videoSeed } from "@/lib/mock-data";

const workSteps = [
  {
    icon: "🙂",
    title: "Cek Mood",
    desc: "Catat perasaanmu tiap hari. Nggak perlu panjang, yang penting jujur.",
  },
  {
    icon: "📝",
    title: "Ambil Tes",
    desc: "Kenali pola cemas, stres, dan burnout lewat screening ringan.",
  },
  {
    icon: "🏆",
    title: "Naik Level",
    desc: "Selesaikan quest harian, kumpulin XP, dan rayain progress kecilmu.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-12 sm:pt-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge>Platform self-growth untuk SMA & mahasiswa</Badge>
            <h1 className="mt-5 text-balance text-5xl font-extrabold leading-[1.08] text-zinc-900 sm:text-6xl">
              Napas Dulu,
              <span className="block text-emerald-700">Kita Naik Level</span>
              Bareng!
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-700">
              Cek mood, ikut quest, ambil tes ringan, dan ngobrol di komunitas suportif. Calm vibes, langkah real, progress
              kebaca.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard" className={`${buttonStyles("primary", "lg")} w-full sm:w-auto`}>
                Mulai Sekarang →
              </Link>
              <Link href="/content" className={`${buttonStyles("outline", "lg")} w-full sm:w-auto`}>
                Lihat Fitur
              </Link>
            </div>
            <p className="mt-4 text-sm text-zinc-600">
              Tenang Aja bukan pengganti psikolog/dokter.
              <Link href="/help/emergency" className="ml-1 font-semibold text-rose-700 underline">
                Butuh bantuan darurat?
              </Link>
            </p>
          </div>

          <HeroScene />
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionTitle
            badge="Cara Kerja"
            title="1-2-3 aja, pelan tapi naik"
            description="Alur simpel biar self-growth kamu lebih kebaca dan terasa lebih ringan."
          />
          <DottedPath className="mt-6 hidden md:block" />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {workSteps.map((step, index) => (
              <FeatureCard
                key={step.title}
                icon={
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white text-base font-bold text-emerald-700 shadow-card">
                    {index + 1}
                  </span>
                }
                title={`${step.icon} ${step.title}`}
                description={step.desc}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-[30px]">
            <div className="mb-3 flex items-center justify-between">
              <SectionTitle title="Artikel & Video" description="Konten pendek, relevan, dan gampang dipraktikkan." />
              <Link href="/content" className={buttonStyles("ghost", "sm")}>
                Lihat Semua
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href={`/content/articles/${articleSeed[0].slug}`} className="rounded-2xl bg-zinc-50 p-3 transition hover:bg-white hover:shadow-card">
                <div className={`mb-3 h-28 rounded-2xl bg-gradient-to-br ${articleSeed[0].cover} p-3 text-3xl`}>🧠</div>
                <p className="text-xs font-semibold text-emerald-700">Artikel • {articleSeed[0].readMinutes} min</p>
                <h3 className="mt-1 text-lg font-bold text-zinc-900">{articleSeed[0].title}</h3>
              </Link>
              <Link href={`/content/videos/${videoSeed[0].slug}`} className="rounded-2xl bg-zinc-50 p-3 transition hover:bg-white hover:shadow-card">
                <div className={`mb-3 h-28 rounded-2xl bg-gradient-to-br ${videoSeed[0].cover} p-3 text-3xl`}>▶️</div>
                <p className="text-xs font-semibold text-emerald-700">Video • {videoSeed[0].duration}</p>
                <h3 className="mt-1 text-lg font-bold text-zinc-900">{videoSeed[0].title}</h3>
              </Link>
            </div>
          </Card>

          <Card className="rounded-[30px] bg-gradient-to-br from-emerald-900 via-emerald-800 to-zinc-900 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">Teman Tenang</p>
            <h3 className="mt-2 text-3xl font-extrabold">Chatbot reflektif buat nemenin kamu.</h3>
            <p className="mt-2 text-sm text-emerald-100">
              Kamu bisa journaling prompt, grounding step, dan check-in emosi kapan pun. Aman, hangat, dan tetap etis.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/chat" className={buttonStyles("accent", "md")}>
                Chat Sekarang
              </Link>
              <Link href="/help/emergency" className={buttonStyles("outline", "md")}>
                Bantuan Darurat
              </Link>
            </div>
            <div className="mt-5">
              <RobotBuddy />
            </div>
          </Card>
        </Container>
      </section>

      <section className="pb-14 pt-8">
        <Container>
          <Card className="rounded-[30px]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <SectionTitle title="Komunitas" description="Ruang aman buat saling dukung. Bukan saling nge-judge." />
              <Link href="/community" className={buttonStyles("outline", "sm")}>
                Lihat Semua
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {communitySeed.slice(0, 2).map((post) => (
                <div key={post.id} className="rounded-2xl border border-emerald-100 bg-cream-50 p-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">{post.category}</span>
                    <span className="text-lg">{post.mood}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-zinc-900">{post.title}</h3>
                  <p className="mt-1 text-sm text-zinc-600">{post.body}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-zinc-700">⭐ {post.support} Dukung</p>
                    <button type="button" className={buttonStyles("accent", "sm")}>
                      Dukung
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}

