"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/mood", label: "Mood" },
  { href: "/tests", label: "Tes" },
  { href: "/content/articles", label: "Artikel" },
  { href: "/content/videos", label: "Video" },
  { href: "/quests", label: "Quest" },
  { href: "/chat", label: "Teman Tenang" },
  { href: "/community", label: "Komunitas" },
];

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/" || pathname.startsWith("/dashboard");
  return pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-cream-50/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="group inline-flex items-center gap-2" aria-label="Ke halaman utama Tenang Aja">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-base font-bold text-emerald-800 transition-transform group-hover:-rotate-6">
            TA
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-zinc-900">
            <span>Tenang</span>
            <span className="ml-1 text-emerald-700">Aja</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-white",
                isActive(pathname, item.href) && "bg-white text-emerald-800 shadow-card",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className={buttonStyles("outline", "md")}>
            Masuk
          </Link>
          <Link href="/register" className={buttonStyles("accent", "md")}>
            Daftar
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-white text-xl text-zinc-700 md:hidden"
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
        >
          {mobileOpen ? "X" : "☰"}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-emerald-100 bg-cream-50 px-4 py-4 md:hidden">
          <nav className="grid gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700",
                  isActive(pathname, item.href) ? "bg-emerald-100 text-emerald-800" : "bg-white",
                )}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link href="/login" className={buttonStyles("outline", "md")} onClick={() => setMobileOpen(false)}>
              Masuk
            </Link>
            <Link href="/register" className={buttonStyles("accent", "md")} onClick={() => setMobileOpen(false)}>
              Daftar
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
