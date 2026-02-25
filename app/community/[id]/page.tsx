import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { findCommunityById } from "@/lib/mock-data";

export default function CommunityDetailPage({ params }: { params: { id: string } }) {
  const post = findCommunityById(params.id);

  if (!post) {
    notFound();
  }

  return (
    <Container className="py-12">
      <Card className="mx-auto max-w-3xl rounded-[30px]">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">{post.category}</span>
          <span className="text-lg">{post.mood}</span>
        </div>
        <h1 className="mt-3 text-4xl font-extrabold text-zinc-900">{post.title}</h1>
        <p className="mt-3 text-zinc-700">{post.body}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
              #{tag}
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm font-semibold text-zinc-700">⭐ {post.support} dukungan</p>

        <div className="mt-7 space-y-3">
          <h2 className="text-xl font-extrabold text-zinc-900">Komentar Dukungan</h2>
          <div className="rounded-2xl border border-emerald-100 bg-cream-50 p-4 text-sm text-zinc-700">
            Kamu nggak sendirian, makasih udah cerita. Semoga harimu lebih ringan pelan-pelan ya 🙌
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-cream-50 p-4 text-sm text-zinc-700">
            Coba mulai dari target kecil dulu hari ini. Proud of you karena udah berani terbuka.
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button type="button" className={buttonStyles("accent", "md")}>
            Dukung Postingan
          </button>
          <button type="button" className={buttonStyles("outline", "md")}>
            Report Konten
          </button>
          <Link href="/community" className={buttonStyles("ghost", "md")}>
            Kembali
          </Link>
        </div>
      </Card>
    </Container>
  );
}
