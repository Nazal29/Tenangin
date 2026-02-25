import Link from "next/link";

import { TemanTenangChat } from "@/components/chat/teman-tenang-chat";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export default function ChatPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Teman Tenang"
        title="Cerita Pelan-Pelan, Kita Cari Napas Bareng"
        description="Chatbot reflektif ini bantu kamu journaling prompt dan grounding step dengan bahasa yang suportif."
      />

      <div className="mt-7 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[30px]">
          <TemanTenangChat />
        </Card>
        <Card className="rounded-[30px] bg-gradient-to-br from-emerald-900 to-zinc-900 text-white">
          <h3 className="text-2xl font-extrabold">Batasan Aman</h3>
          <ul className="mt-3 space-y-2 text-sm text-emerald-100">
            <li>• Bukan pengganti psikolog/dokter.</li>
            <li>• Tidak memberikan diagnosis medis.</li>
            <li>• Jika terdeteksi self-harm, chatbot akan arahkan ke bantuan darurat.</li>
          </ul>
          <Link href="/help/emergency" className={`${buttonStyles("accent", "md")} mt-5`}>
            Buka Bantuan Darurat
          </Link>
        </Card>
      </div>
    </Container>
  );
}
