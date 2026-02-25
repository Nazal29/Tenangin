import { ContentHub } from "@/components/content/content-hub";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export default function VideoListPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Video"
        title="Tonton, Praktikkan, Rasakan Bedanya"
        description="Kumpulan video pendek buat grounding, fokus, tidur lebih rapi, dan menjaga energi harian."
      />
      <div className="mt-7">
        <ContentHub initialTab="video" lockTab />
      </div>
    </Container>
  );
}
