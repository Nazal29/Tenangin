"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { MOOD_OPTIONS } from "@/lib/constants";

export function MoodForm() {
  const router = useRouter();
  const [mood, setMood] = useState("??");
  const [energy, setEnergy] = useState(3);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/mood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood, energy, note }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal simpan mood.");
      return;
    }

    setMessage("Mood harian berhasil disimpan. Good job!");
    setNote("");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Form mood harian">
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-700">Mood kamu hari ini</legend>
        <div className="flex flex-wrap gap-2">
          {MOOD_OPTIONS.map((item) => (
            <button
              key={item.emoji}
              type="button"
              onClick={() => setMood(item.emoji)}
              className={`rounded-xl border px-3 py-2 text-2xl ${mood === item.emoji ? "border-indigo-500 bg-indigo-50" : "border-slate-200 bg-white"}`}
              aria-label={`Pilih mood ${item.label}`}
            >
              {item.emoji}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="energy" className="mb-1 block text-sm font-medium text-slate-700">
          Energi (1-5)
        </label>
        <input
          id="energy"
          type="range"
          min={1}
          max={5}
          value={energy}
          onChange={(event) => setEnergy(Number(event.target.value))}
          className="w-full"
          aria-label="Pilih level energi"
        />
        <p className="text-sm text-slate-600">Nilai sekarang: {energy}</p>
      </div>

      <div>
        <label htmlFor="note" className="mb-1 block text-sm font-medium text-slate-700">
          Catatan singkat (opsional)
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="min-h-24 w-full rounded-xl border border-slate-300 px-3 py-2"
          maxLength={280}
          placeholder="Hari ini rasanya..."
        />
      </div>

      {message ? <p className="rounded-lg bg-slate-100 p-2 text-sm text-slate-700">{message}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-70"
      >
        {loading ? "Menyimpan..." : "Simpan Mood"}
      </button>
    </form>
  );
}


