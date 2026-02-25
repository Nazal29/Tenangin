import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

const emergencyItems = [
  {
    title: "Darurat Umum",
    subtitle: "Hubungi 112",
    action: "Telepon 112",
    href: "tel:112",
  },
  {
    title: "Layanan Kesehatan Jiwa",
    subtitle: "Kemenkes / Sehat Jiwa",
    action: "Cek Nomor Terbaru",
    href: "https://kemkes.go.id",
  },
  {
    title: "Fasilitas Medis",
    subtitle: "IGD Terdekat",
    action: "Cari IGD Sekarang",
    href: "https://www.google.com/maps/search/igd+terdekat",
  },
];

export default function EmergencyPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Bantuan Darurat"
        title="Kalau Kamu Lagi di Titik Krisis, Cari Bantuan Sekarang"
        description="Kamu penting. Kamu layak ditolong. Jangan hadapi kondisi berbahaya sendirian."
      />

      <Card className="mt-7 rounded-[30px] border-rose-200 bg-rose-50">
        <p className="text-sm font-semibold text-rose-900">
          Jika ada dorongan menyakiti diri atau merasa tidak aman, segera hubungi layanan darurat dan orang tepercaya di dekatmu.
        </p>
      </Card>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {emergencyItems.map((item) => (
          <Card key={item.title} className="rounded-[24px] border-rose-100">
            <p className="text-sm font-semibold text-zinc-600">{item.title}</p>
            <h3 className="mt-1 text-xl font-extrabold text-zinc-900">{item.subtitle}</h3>
            <Link href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} className={`${buttonStyles("accent", "md")} mt-4`}>
              {item.action}
            </Link>
          </Card>
        ))}
      </div>

      <Card className="mt-5 rounded-[28px] bg-white">
        <h3 className="text-2xl font-extrabold text-zinc-900">Langkah cepat yang bisa kamu lakukan sekarang</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700">
          <li>Hubungi 112 atau layanan darurat terdekat.</li>
          <li>Chat/telepon orang tepercaya: keluarga, teman, mentor, atau wali.</li>
          <li>Pindah ke tempat aman yang dekat dengan orang lain.</li>
        </ol>
        <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
          Disclaimer: Informasi ini bukan pengganti layanan medis profesional. Selalu cek nomor hotline terbaru dari sumber resmi.
        </p>
      </Card>
    </Container>
  );
}
