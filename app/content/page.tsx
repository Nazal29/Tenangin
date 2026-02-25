import { ContentHub } from "@/components/content/content-hub";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export default function ContentPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Konten"
        title="Artikel & Video untuk Naik Level Pelan-Pelan"
        description="Cari konten berdasarkan topik yang lagi kamu butuhin sekarang."
      />
      <div className="mt-7">
        <ContentHub />
      </div>
    </Container>
  );
}
