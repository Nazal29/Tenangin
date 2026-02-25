import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { communitySeed } from "@/lib/mock-data";

export default function CommunityPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Komunitas"
        title="Cerita Anonim, Saling Dukung"
        description="Ruang aman untuk berbagi pengalaman tanpa bullying dan tanpa menghakimi."
      />

      <Card className="mt-6 rounded-[24px] border-amber-200 bg-amber-50">
        <p className="text-sm font-semibold text-amber-900">Guideline Komunitas</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">
          <li>Gunakan bahasa yang sopan dan suportif.</li>
          <li>Dilarang bullying, ujaran kebencian, atau konten berbahaya.</li>
          <li>Jika melihat konten tidak aman, gunakan fitur report.</li>
        </ul>
      </Card>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {communitySeed.map((post) => (
          <Card key={post.id} className="rounded-[26px]">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">{post.category}</span>
              <span className="text-lg">{post.mood}</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-zinc-900">{post.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{post.body}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-600">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-zinc-700">⭐ {post.support} Dukung</p>
              <div className="flex gap-2">
                <button type="button" className={buttonStyles("accent", "sm")}>
                  Dukung
                </button>
                <Link href={`/community/${post.id}`} className={buttonStyles("outline", "sm")}>
                  Detail
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
