"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type ContentCompleteButtonProps = {
  contentType: "ARTICLE" | "VIDEO";
  contentId: string;
  completed?: boolean;
};

export function ContentCompleteButton({ contentType, contentId, completed = false }: ContentCompleteButtonProps) {
  const router = useRouter();
  const [claimed, setClaimed] = useState(completed);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onClaim = async () => {
    if (claimed) return;

    setLoading(true);
    setMessage("");

    const response = await fetch("/api/content/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contentType, contentId }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal klaim XP.");
      return;
    }

    setClaimed(true);
    setMessage("XP +20 berhasil ditambah!");
    router.refresh();
  };

  return (
    <div>
      <button
        type="button"
        onClick={onClaim}
        disabled={loading || claimed}
        className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        {claimed ? "XP Sudah Diklaim" : loading ? "Menyimpan..." : "Selesai baca/tonton (+20 XP)"}
      </button>
      {message ? <p className="mt-2 text-xs text-slate-600">{message}</p> : null}
    </div>
  );
}


