import { ContentHub } from "@/components/content/content-hub";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export default function ArticleListPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Artikel"
        title="Bacaan Ringan, Dampak Panjang"
        description="Insight singkat seputar overthinking, burnout, relasi, percaya diri, produktivitas, dan tidur."
      />
      <div className="mt-7">
        <ContentHub initialTab="artikel" lockTab />
      </div>
    </Container>
  );
}
