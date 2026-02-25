"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { contentCategories, articleSeed, videoSeed } from "@/lib/mock-data";

type TabType = "artikel" | "video";

export function ContentHub({ initialTab = "artikel", lockTab = false }: { initialTab?: TabType; lockTab?: boolean }) {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof contentCategories)[number]>("Semua");

  const filteredArticles = useMemo(() => {
    return articleSeed.filter((item) => {
      const matchesCategory = category === "Semua" || item.category === category;
      const matchesQuery = `${item.title} ${item.excerpt}`.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const filteredVideos = useMemo(() => {
    return videoSeed.filter((item) => {
      const matchesCategory = category === "Semua" || item.category === category;
      const matchesQuery = `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const showArticles = activeTab === "artikel";

  return (
    <div className="space-y-5">
      {!lockTab ? (
        <div className="inline-flex rounded-2xl border border-emerald-100 bg-white p-1.5 shadow-card">
          <button
            type="button"
            onClick={() => setActiveTab("artikel")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              showArticles ? "bg-emerald-100 text-emerald-800" : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            Artikel
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("video")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              !showArticles ? "bg-emerald-100 text-emerald-800" : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            Video
          </button>
        </div>
      ) : null}

      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <label className="relative">
          <span className="sr-only">Cari konten</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari topik favoritmu..."
            className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-4 text-sm outline-none ring-0 transition focus:border-emerald-400"
          />
        </label>
        <label className="relative">
          <span className="sr-only">Filter kategori</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as (typeof contentCategories)[number])}
            className="h-11 min-w-[190px] rounded-2xl border border-emerald-200 bg-white px-4 text-sm font-medium text-zinc-700"
          >
            {contentCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      {showArticles ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredArticles.map((item) => (
            <Card key={item.slug} className="overflow-hidden rounded-[24px] p-0">
              <div className={`h-40 bg-gradient-to-br ${item.cover} p-5 text-5xl`}>📰</div>
              <div className="p-4">
                <p className="text-xs font-semibold text-emerald-700">
                  {item.category} • {item.readMinutes} min read
                </p>
                <h3 className="mt-1 text-xl font-bold text-zinc-900">{item.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{item.excerpt}</p>
                <Link href={`/content/articles/${item.slug}`} className={`${buttonStyles("outline", "sm")} mt-4`}>
                  Baca Detail
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredVideos.map((item) => (
            <Card key={item.slug} className="overflow-hidden rounded-[24px] p-0">
              <div className={`h-40 bg-gradient-to-br ${item.cover} p-5 text-5xl`}>🎬</div>
              <div className="p-4">
                <p className="text-xs font-semibold text-emerald-700">
                  {item.category} • {item.duration}
                </p>
                <h3 className="mt-1 text-xl font-bold text-zinc-900">{item.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{item.description}</p>
                <Link href={`/content/videos/${item.slug}`} className={`${buttonStyles("outline", "sm")} mt-4`}>
                  Tonton Detail
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
