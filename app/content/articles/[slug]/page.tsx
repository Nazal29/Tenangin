import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { findArticleBySlug } from "@/lib/mock-data";

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const article = findArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <Container className="py-12">
      <Card className="mx-auto max-w-3xl rounded-[30px]">
        <div className={`h-56 rounded-[24px] bg-gradient-to-br ${article.cover} p-6 text-6xl`}>📰</div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          {article.category} • {article.readMinutes} menit baca
        </p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight text-zinc-900">{article.title}</h1>
        <p className="mt-3 text-lg text-zinc-700">{article.excerpt}</p>

        <article className="prose-soft mt-7">
          {article.content.map((paragraph, index) => (
            <p key={`${article.slug}-${index}`}>{paragraph}</p>
          ))}
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/content/articles" className={buttonStyles("outline", "md")}>
            ← Kembali ke Artikel
          </Link>
          <Link href="/content/videos" className={buttonStyles("primary", "md")}>
            Lanjut ke Video
          </Link>
        </div>
      </Card>
    </Container>
  );
}
