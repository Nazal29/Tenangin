"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { CATEGORIES } from "@/lib/constants";

export function CommunityPostForm({ defaultAnonymous }: { defaultAnonymous: boolean }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [moodTag, setMoodTag] = useState("??");
  const [anonymous, setAnonymous] = useState(defaultAnonymous);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/community/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        category,
        moodTag,
        anonymous,
      }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal membuat postingan.");
      return;
    }

    router.push(`/community/${data.post.id}`);
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Form post komunitas">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium text-slate-700">
          Judul
        </label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Contoh: Tips biar nggak kebanyakan mikir sebelum tidur"
          required
          minLength={8}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium text-slate-700">
            Kategori
          </label>
          <select id="category" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2">
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="moodTag" className="mb-1 block text-sm font-medium text-slate-700">
            Tag mood
          </label>
          <input id="moodTag" value={moodTag} onChange={(event) => setMoodTag(event.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2" maxLength={3} required />
        </div>
      </div>

      <div>
        <label htmlFor="content" className="mb-1 block text-sm font-medium text-slate-700">
          Cerita kamu
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="min-h-40 w-full rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Ceritain pelan-pelan, kamu aman di sini..."
          required
          minLength={20}
        />
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} />
        Posting anonim
      </label>

      {message ? <p className="rounded-lg bg-rose-50 p-2 text-sm text-rose-700">{message}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-70"
      >
        {loading ? "Posting..." : "Kirim Postingan"}
      </button>
    </form>
  );
}


