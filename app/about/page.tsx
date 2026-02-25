import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

const innovateItems = [
  {
    key: "I",
    title: "Impel Novelty",
    desc: "Mendorong cara baru self-growth yang fun, bukan menakutkan.",
  },
  {
    key: "N",
    title: "Navigate",
    desc: "Bantu pemuda navigasi emosi, stres, dan tekanan akademik dengan langkah jelas.",
  },
  {
    key: "O",
    title: "Optimize",
    desc: "Optimalkan kebiasaan harian lewat quest, mood tracking, dan insight ringan.",
  },
  {
    key: "V",
    title: "Validate",
    desc: "Memvalidasi perasaan pengguna tanpa menghakimi atau meremehkan.",
  },
  {
    key: "A",
    title: "Advance",
    desc: "Mendorong perkembangan bertahap: dari sadar diri ke aksi kecil yang konsisten.",
  },
  {
    key: "T",
    title: "Team Up",
    desc: "Bangun komunitas suportif yang anti-bully dan aman untuk berbagi.",
  },
  {
    key: "E",
    title: "Ethical Design",
    desc: "Selalu menempatkan keamanan, empati, dan batasan etika sebagai prioritas.",
  },
];

export default function AboutPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="About Tenang Aja"
        title="Kenapa Tenang Aja dibikin?"
        description="Karena banyak pelajar dan mahasiswa lagi berjuang dalam diam. Tenang Aja hadir buat jadi teman self-growth yang lebih dekat, ringan, dan manusiawi."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="text-xl font-bold text-zinc-900">Masalah yang Kami Lihat</h3>
          <p className="mt-2 text-sm text-zinc-600">
            Banyak anak muda kesulitan menemukan ruang aman untuk cerita, bingung mulai self-care dari mana, dan sering merasa
            progress-nya nggak terlihat.
          </p>
        </Card>
        <Card>
          <h3 className="text-xl font-bold text-zinc-900">Tujuan Tenang Aja</h3>
          <p className="mt-2 text-sm text-zinc-600">
            Menjadikan perawatan kesehatan mental lebih ramah, relevan, dan praktis lewat konten, quest, mood tracker, dan komunitas
            suportif.
          </p>
        </Card>
        <Card>
          <h3 className="text-xl font-bold text-zinc-900">Konsep Naik Level</h3>
          <p className="mt-2 text-sm text-zinc-600">
            Kita pakai gamifikasi supaya perjalanan self-growth terasa lebih seru: ada XP, level, streak, dan lencana dari kebiasaan
            kecil yang konsisten.
          </p>
        </Card>
      </div>

      <Card className="mt-6 rounded-[28px] bg-gradient-to-br from-emerald-900 to-emerald-700 text-white">
        <h3 className="text-3xl font-extrabold">Nilai Sosial yang Kita Bawa</h3>
        <p className="mt-3 max-w-3xl text-sm text-emerald-100">
          Tenang Aja bukan cuma aplikasi, tapi ekosistem dukungan. Komunitas dibangun dengan guideline anti-bullying, fitur report,
          dan bahasa yang saling jaga. Kita percaya sehat mental itu perjalanan bersama.
        </p>
      </Card>

      <div className="mt-10">
        <SectionTitle badge="INNOVATE" title="Framework Inovasi Tenang Aja" description="Nilai desain yang ngarahin cara kami membangun produk." />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {innovateItems.map((item) => (
            <Card key={item.title} className="rounded-[24px]">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-200 text-base font-extrabold text-amber-900">
                {item.key}
              </div>
              <h4 className="mt-3 text-lg font-bold text-zinc-900">{item.title}</h4>
              <p className="mt-1 text-sm text-zinc-600">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}

