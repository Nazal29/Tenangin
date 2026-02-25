"use client";

import { useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export default function NewCommunityPage() {
  const [message, setMessage] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Postingan terkirim di mode demo. Moderasi aktif: anti-bully dan anti-konten berbahaya.");
  }

  return (
    <Container className="py-12">
      <Card className="mx-auto max-w-3xl rounded-[30px]">
        <h1 className="text-3xl font-extrabold text-zinc-900">Buat Postingan Komunitas</h1>
        <p className="mt-2 text-sm text-zinc-600">Ceritain pengalamanmu dengan bahasa yang aman dan suportif.</p>
        <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900">
          Dilarang konten bullying, ujaran kebencian, atau konten yang melanggar norma/hukum.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="title" className="mb-1 block text-sm font-semibold text-zinc-700">
              Judul
            </label>
            <input id="title" className="h-11 w-full rounded-2xl border border-emerald-200 px-4 text-sm" required />
          </div>
          <div>
            <label htmlFor="body" className="mb-1 block text-sm font-semibold text-zinc-700">
              Isi Cerita
            </label>
            <textarea id="body" className="min-h-32 w-full rounded-2xl border border-emerald-200 px-4 py-3 text-sm" required />
          </div>
          <button type="submit" className={buttonStyles("primary", "md")}>
            Kirim Postingan
          </button>
        </form>

        {message ? <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{message}</p> : null}
      </Card>
    </Container>
  );
}
