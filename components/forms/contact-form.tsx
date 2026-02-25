"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { contactSchema } from "@/lib/validations/schemas";

type ContactFormState = {
  name: string;
  contact: string;
  message: string;
};

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>({ name: "", contact: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");

  function update<K extends keyof ContactFormState>(key: K, value: ContactFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setToast("");

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
      const formatted = parsed.error.flatten().fieldErrors;
      if (formatted.name?.[0]) nextErrors.name = formatted.name[0];
      if (formatted.contact?.[0]) nextErrors.contact = formatted.contact[0];
      if (formatted.message?.[0]) nextErrors.message = formatted.message[0];
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await response.json();
    setSubmitting(false);

    if (!response.ok) {
      setToast(data.error ?? "Pesan gagal dikirim. Coba lagi, ya.");
      return;
    }

    setForm({ name: "", contact: "", message: "" });
    setToast("Pesan terkirim. Tim Tenang Aja bakal balas secepatnya!");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Form contact Tenang Aja">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold text-zinc-700">
          Nama
        </label>
        <input
          id="name"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-4 text-sm"
          placeholder="Nama kamu"
        />
        {errors.name ? <p className="mt-1 text-xs text-rose-700">{errors.name}</p> : null}
      </div>

      <div>
        <label htmlFor="contact" className="mb-1 block text-sm font-semibold text-zinc-700">
          Email / WhatsApp
        </label>
        <input
          id="contact"
          value={form.contact}
          onChange={(event) => update("contact", event.target.value)}
          className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-4 text-sm"
          placeholder="email@kamu.com / 08xxxxxx"
        />
        {errors.contact ? <p className="mt-1 text-xs text-rose-700">{errors.contact}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold text-zinc-700">
          Pesan
        </label>
        <textarea
          id="message"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          className="min-h-32 w-full rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm"
          placeholder="Tulis kebutuhanmu di sini..."
        />
        {errors.message ? <p className="mt-1 text-xs text-rose-700">{errors.message}</p> : null}
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Mengirim..." : "Kirim Pesan"}
      </Button>

      {toast ? (
        <p className="animate-soft-pop rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {toast}
        </p>
      ) : null}
    </form>
  );
}

