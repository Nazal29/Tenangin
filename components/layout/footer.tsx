import Link from "next/link";

import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-emerald-100 bg-white/70 py-10">
      <Container className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="text-2xl font-extrabold text-zinc-900">
            <span>Tenang</span>
            <span className="ml-1 text-emerald-700">Aja</span>
          </h3>
          <p className="mt-3 max-w-xl text-sm text-zinc-600">
            Platform self-growth mental wellness untuk SMA dan mahasiswa Indonesia. Vibes hangat, fitur fun, tetap aman, dan
            nggak menggurui.
          </p>
          <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
            Disclaimer: Tenang Aja bukan pengganti psikolog/dokter dan tidak memberikan diagnosis medis.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-zinc-500">Navigasi Cepat</p>
          <div className="mt-3 grid gap-2 text-sm">
            <Link href="/about" className="text-zinc-700 hover:text-emerald-700">
              About
            </Link>
            <Link href="/content" className="text-zinc-700 hover:text-emerald-700">
              Content
            </Link>
            <Link href="/contact" className="text-zinc-700 hover:text-emerald-700">
              Contact
            </Link>
            <Link href="/help/emergency" className="text-zinc-700 hover:text-rose-700">
              Emergency
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
