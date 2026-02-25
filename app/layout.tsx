import type { Metadata } from "next";
import Link from "next/link";
import { Poppins } from "next/font/google";

import "./globals.css";
import { SessionProviderWrapper } from "@/components/providers/session-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { buttonStyles } from "@/components/ui/button";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Tenang Aja | Platform Self-Growth Mental Wellness",
    template: "%s | Tenang Aja",
  },
  description:
    "Tenang Aja: platform self-growth mental wellness untuk SMA dan mahasiswa Indonesia. Cek mood, naik level, belajar self-care, dan saling dukung.",
  openGraph: {
    title: "Tenang Aja",
    description:
      "Calm futuristic mental wellness platform dengan nuansa earthy, ramah, dan aman untuk Gen Z Indonesia.",
    type: "website",
    locale: "id_ID",
    url: "http://localhost:3000",
    siteName: "Tenang Aja",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={poppins.variable}>
        <SessionProviderWrapper>
          <div className="relative min-h-screen overflow-x-clip">
            <div className="pointer-events-none absolute left-2 top-24 h-32 w-32 rounded-full bg-emerald-200/35 blur-3xl" />
            <div className="pointer-events-none absolute right-0 top-64 h-40 w-40 rounded-full bg-amber-200/35 blur-3xl" />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
          <Link
            href="/help/emergency"
            className={`${buttonStyles("accent", "md")} fixed bottom-4 right-4 z-50 rounded-full bg-rose-500 px-4 text-white hover:bg-rose-600 sm:bottom-5 sm:right-5`}
            aria-label="Buka bantuan darurat"
          >
            Bantuan Darurat
          </Link>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}



