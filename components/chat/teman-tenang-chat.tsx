"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { useChatStore } from "@/lib/stores/chat-store";

const crisisKeywords = [
  "bunuh diri",
  "pengen mati",
  "ingin mati",
  "akhiri hidup",
  "nyakitin diri",
  "melukai diri",
  "self harm",
  "suicide",
  "mati aja",
];

const journalingPrompts = [
  "Hal apa yang paling berat hari ini, dan kenapa?",
  "Kebutuhan apa yang belum terpenuhi minggu ini?",
  "Satu hal kecil yang bisa kamu kontrol malam ini apa?",
  "Kalau sahabatmu ada di posisi ini, kamu akan ngomong apa ke dia?",
  "Dari 0-10, energi kamu sekarang berapa dan kenapa?",
];

function buildResponse(text: string) {
  const lower = text.toLowerCase();

  if (crisisKeywords.some((word) => lower.includes(word))) {
    return {
      text: "Aku denger kamu lagi di titik yang sangat berat. Kamu penting, dan kamu layak dapat bantuan langsung sekarang. Tolong segera hubungi layanan darurat 112, atau orang tepercaya di sekitarmu.",
      isCrisis: true,
    };
  }

  if (lower.includes("cemas") || lower.includes("panik") || lower.includes("overthinking")) {
    return {
      text: "Makasih udah cerita. Yuk grounding cepat: tarik napas 4 detik, tahan 4 detik, hembus 6 detik. Ulang 5 kali. Setelah itu, coba jawab prompt ini: hal apa yang paling bikin pikiranmu muter sekarang?",
      isCrisis: false,
    };
  }

  if (lower.includes("burnout") || lower.includes("capek") || lower.includes("lelah")) {
    return {
      text: "Kedengarannya energimu lagi kepakai banyak banget. Coba micro-reset 10 menit: minum air, lepas layar, gerak ringan, lalu pilih 1 tugas paling ringan. Kamu nggak harus beresin semua sekaligus.",
      isCrisis: false,
    };
  }

  if (lower.includes("sedih") || lower.includes("down") || lower.includes("sendiri")) {
    return {
      text: "Perasaan itu valid. Kamu nggak lebay kok. Kalau aman buatmu, coba tulis 3 kalimat: aku merasa..., yang paling berat..., dan yang aku butuhkan sekarang....",
      isCrisis: false,
    };
  }

  const prompt = journalingPrompts[Math.floor(Math.random() * journalingPrompts.length)];
  return {
    text: `Aku nangkep poinmu. Kita coba refleksi bareng pelan-pelan ya. Prompt journaling: ${prompt}`,
    isCrisis: false,
  };
}

export function TemanTenangChat() {
  const { messages, addMessage, clearMessages } = useChatStore();
  const [input, setInput] = useState("");

  const latestCrisis = useMemo(() => {
    return [...messages].reverse().find((item) => item.role === "bot" && item.isCrisis);
  }, [messages]);

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;

    addMessage({
      id: `${Date.now()}-u`,
      role: "user",
      text: value,
      createdAt: new Date().toISOString(),
    });

    const response = buildResponse(value);
    addMessage({
      id: `${Date.now()}-b`,
      role: "bot",
      text: response.text,
      createdAt: new Date().toISOString(),
      isCrisis: response.isCrisis,
    });

    setInput("");
  };

  return (
    <div className="space-y-4">
      <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border border-emerald-100 bg-cream-50 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
              message.role === "user"
                ? "ml-auto bg-emerald-700 text-white"
                : message.isCrisis
                  ? "bg-rose-100 text-rose-900"
                  : "bg-white text-zinc-800"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="space-y-3" aria-label="Form chat Teman Tenang">
        <div>
          <label htmlFor="chatInput" className="mb-1 block text-sm font-semibold text-zinc-700">
            Ceritain kondisi kamu sekarang
          </label>
          <textarea
            id="chatInput"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-h-24 w-full rounded-2xl border border-emerald-200 bg-white px-3 py-2"
            placeholder="Aku lagi..."
            maxLength={500}
            required
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="submit" className={buttonStyles("primary", "sm")}>
            Kirim
          </button>
          <button type="button" onClick={clearMessages} className={buttonStyles("outline", "sm")}>
            Reset chat
          </button>
        </div>
      </form>

      {latestCrisis ? (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4">
          <p className="text-sm font-semibold text-rose-800">Mode krisis aktif</p>
          <p className="mt-1 text-sm text-rose-700">
            Tolong cari bantuan langsung sekarang: hubungi layanan darurat, kontak orang tepercaya, atau pergi ke IGD terdekat.
          </p>
          <Link href="/help/emergency" className={`${buttonStyles("accent", "sm")} mt-3 bg-rose-600 text-white hover:bg-rose-700`}>
            Buka Bantuan Darurat
          </Link>
        </div>
      ) : null}
    </div>
  );
}


