"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type QuestItem = {
  id: number;
  title: string;
  description: string;
  type: string;
  xpReward: number;
  completed: boolean;
};

export function QuestList({ quests }: { quests: QuestItem[] }) {
  const router = useRouter();
  const [loadingQuestId, setLoadingQuestId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const completeQuest = async (questId: number) => {
    setLoadingQuestId(questId);
    setMessage("");

    const response = await fetch("/api/quests/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questId }),
    });

    const data = await response.json();
    setLoadingQuestId(null);

    if (!response.ok) {
      setMessage(data.error || "Gagal claim quest.");
      return;
    }

    setMessage(data.message || "Quest selesai, XP bertambah!");
    router.refresh();
  };

  return (
    <div className="space-y-3">
      {quests.map((quest) => (
        <div key={quest.id} className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold text-slate-900">{quest.title}</p>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">{quest.type === "DAILY" ? "Harian" : "Mingguan"}</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">{quest.description}</p>
          <p className="mt-2 text-xs font-semibold text-amber-700">+{quest.xpReward} XP</p>
          <button
            type="button"
            onClick={() => completeQuest(quest.id)}
            disabled={quest.completed || loadingQuestId === quest.id}
            className="mt-3 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {quest.completed ? "Sudah Selesai" : loadingQuestId === quest.id ? "Menyimpan..." : "Tandai Selesai"}
          </button>
        </div>
      ))}
      {message ? <p className="rounded-lg bg-slate-100 p-2 text-sm text-slate-700">{message}</p> : null}
    </div>
  );
}


