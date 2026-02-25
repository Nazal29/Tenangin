import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { findVideoBySlug } from "@/lib/mock-data";

export default function VideoDetailPage({ params }: { params: { slug: string } }) {
  const video = findVideoBySlug(params.slug);

  if (!video) {
    notFound();
  }

  return (
    <Container className="py-12">
      <Card className="mx-auto max-w-4xl rounded-[30px]">
        <div className="aspect-video overflow-hidden rounded-[24px] border border-emerald-100 bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}`}
            title={video.title}
            loading="lazy"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          {video.category} • {video.duration}
        </p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight text-zinc-900">{video.title}</h1>
        <p className="mt-3 text-lg text-zinc-700">{video.description}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/content/videos" className={buttonStyles("outline", "md")}>
            ← Kembali ke Video
          </Link>
          <Link href="/content/articles" className={buttonStyles("primary", "md")}>
            Cek Artikel Terkait
          </Link>
        </div>
      </Card>
    </Container>
  );
}
