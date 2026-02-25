"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { AGE_RANGES, PREFERENCES } from "@/lib/constants";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [ageRange, setAgeRange] = useState("A18_20");
  const [preferences, setPreferences] = useState<string[]>(["cemas"]);
  const [anonymousMode, setAnonymousMode] = useState(true);
  const [message, setMessage] = useState("");

  const togglePreference = (value: string) => {
    setPreferences((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Akun demo berhasil dibuat. Versi lomba menggunakan mode front-end showcase.");
    setName("");
    setEmail("");
    setPassword("");
    setNickname("");
    setAgeRange("A18_20");
    setPreferences(["cemas"]);
    setAnonymousMode(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Form register">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold text-zinc-700">
            Nama lengkap
          </label>
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-3 py-2"
            required
          />
        </div>
        <div>
          <label htmlFor="nickname" className="mb-1 block text-sm font-semibold text-zinc-700">
            Nama panggilan
          </label>
          <input
            id="nickname"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-3 py-2"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold text-zinc-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-3 py-2"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-semibold text-zinc-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-3 py-2"
            required
            minLength={8}
          />
        </div>
      </div>

      <div>
        <label htmlFor="ageRange" className="mb-1 block text-sm font-semibold text-zinc-700">
          Umur range
        </label>
        <select
          id="ageRange"
          value={ageRange}
          onChange={(event) => setAgeRange(event.target.value)}
          className="h-11 w-full rounded-2xl border border-emerald-200 bg-white px-3 py-2"
        >
          {AGE_RANGES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-zinc-700">Preferensi topik</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PREFERENCES.map((item) => (
            <label
              key={item.value}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-white p-2 text-sm text-zinc-700"
            >
              <input
                type="checkbox"
                checked={preferences.includes(item.value)}
                onChange={() => togglePreference(item.value)}
                aria-label={`Pilih preferensi ${item.label}`}
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
        <input type="checkbox" checked={anonymousMode} onChange={(event) => setAnonymousMode(event.target.checked)} />
        Aktifkan mode anonim default di komunitas
      </label>

      <button type="submit" className={`${buttonStyles("primary", "md")} w-full`}>
        Bikin Akun
      </button>

      {message ? <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{message}</p> : null}

      <p className="text-center text-sm text-zinc-600">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-semibold text-emerald-700">
          Masuk
        </Link>
      </p>
    </form>
  );
}
