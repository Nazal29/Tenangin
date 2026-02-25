"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CommunityActions({ postId }: { postId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loadingSupport, setLoadingSupport] = useState(false);
  const [loadingReport, setLoadingReport] = useState(false);

  const support = async () => {
    setLoadingSupport(true);
    setMessage("");

    const response = await fetch("/api/community/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId }),
    });

    const data = await response.json();
    setLoadingSupport(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal memberi dukungan.");
      return;
    }

    setMessage(data.message || "Terima kasih sudah kasih dukungan.");
    router.refresh();
  };

  const report = async () => {
    const reason = window.prompt("Alasan report (contoh: bullying, spam, trigger berbahaya):");
    if (!reason) return;

    setLoadingReport(true);
    setMessage("");

    const response = await fetch("/api/community/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, reason }),
    });

    const data = await response.json();
    setLoadingReport(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal report.");
      return;
    }

    setMessage("Report terkirim. Tim akan review konten ini.");
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={support}
          disabled={loadingSupport}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-70"
        >
          {loadingSupport ? "Memproses..." : "Dukung"}
        </button>
        <button
          type="button"
          onClick={report}
          disabled={loadingReport}
          className="rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-70"
        >
          {loadingReport ? "Mengirim..." : "Report"}
        </button>
      </div>
      {message ? <p className="text-xs text-slate-500">{message}</p> : null}
    </div>
  );
}


