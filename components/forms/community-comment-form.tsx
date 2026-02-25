"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CommunityCommentForm({
  postId,
  defaultAnonymous,
}: {
  postId: string;
  defaultAnonymous: boolean;
}) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [anonymous, setAnonymous] = useState(defaultAnonymous);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/community/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, content, anonymous }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal kirim komentar.");
      return;
    }

    setContent("");
    setMessage("Komentar kamu sudah dikirim.");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3" aria-label="Form komentar komunitas">
      <div>
        <label htmlFor="commentContent" className="mb-1 block text-sm font-medium text-slate-700">
          Komentar dukungan
        </label>
        <textarea
          id="commentContent"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="min-h-24 w-full rounded-xl border border-slate-300 px-3 py-2"
          required
          maxLength={500}
        />
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} />
        Komentar anonim
      </label>

      {message ? <p className="rounded-lg bg-slate-100 p-2 text-sm text-slate-700">{message}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-70"
      >
        {loading ? "Mengirim..." : "Kirim Komentar"}
      </button>
    </form>
  );
}


