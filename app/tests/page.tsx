import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

const testList = [
  {
    title: "Tes Anxiety Ringan",
    desc: "Cek cepat intensitas rasa cemas dalam keseharian.",
  },
  {
    title: "Tes Stress Ringan",
    desc: "Lihat apakah beban harianmu mulai terlalu padat.",
  },
  {
    title: "Tes Burnout Ringan",
    desc: "Pantau sinyal lelah mental berkepanjangan.",
  },
];

export default function TestsPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Mental Check"
        title="Kenali Kondisimu, Bukan Menghakimi Diri"
        description="Screening ringan untuk refleksi. Bukan alat diagnosis medis."
      />

      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {testList.map((item) => (
          <Card key={item.title} className="rounded-[24px]">
            <h3 className="text-xl font-bold text-zinc-900">{item.title}</h3>
            <p className="mt-2 text-sm text-zinc-600">{item.desc}</p>
            <button type="button" className={`${buttonStyles("primary", "sm")} mt-4`}>
              Mulai Tes
            </button>
          </Card>
        ))}
      </div>

      <Card className="mt-5 rounded-[24px] border-amber-200 bg-amber-50">
        <p className="text-sm font-semibold text-amber-900">
          Jika hasilmu terasa berat atau kamu sedang dalam krisis, segera cari bantuan profesional.
          <Link href="/help/emergency" className="ml-1 underline">
            Buka bantuan darurat
          </Link>
        </p>
      </Card>
    </Container>
  );
}
