"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonStyles } from "@/components/ui/button";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Mode lomba aktif: login demo siap, integrasi backend bisa diaktifkan saat deployment final.");
    setEmail("");
    setPassword("");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Form login">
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

      <button type="submit" className={`${buttonStyles("primary", "md")} w-full`}>
        Masuk
      </button>

      {message ? <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{message}</p> : null}

      <p className="text-center text-sm text-zinc-600">
        Belum punya akun?{" "}
        <Link href="/register" className="font-semibold text-emerald-700">
          Daftar
        </Link>
      </p>
    </form>
  );
}
