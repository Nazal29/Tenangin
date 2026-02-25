import { ContactForm } from "@/components/forms/contact-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

const socials = [
  { name: "Instagram", value: "@tenangaja", href: "#" },
  { name: "TikTok", value: "@tenangaja", href: "#" },
  { name: "Email", value: "halo@tenangaja", href: "mailto:halo@tenangaja" },
];

export default function ContactPage() {
  return (
    <Container className="py-12">
      <SectionTitle
        badge="Contact"
        title="Yuk Ngobrol Bareng Tim Tenang Aja"
        description="Punya pertanyaan, ide kolaborasi, atau feedback? Kirim pesanmu di bawah."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="neo-card rounded-[30px] border-white/70 bg-white/80 backdrop-blur">
          <h2 className="text-2xl font-extrabold text-zinc-900">Form Kontak</h2>
          <p className="mt-1 text-sm text-zinc-600">Kami baca setiap pesan dengan serius dan empati.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>

        <Card className="rounded-[30px] bg-gradient-to-br from-emerald-900 to-emerald-700 text-white">
          <h3 className="text-2xl font-extrabold">Narahubung</h3>
          <p className="mt-2 text-sm text-emerald-100">Kamu juga bisa hubungi kami lewat sosial media berikut.</p>
          <div className="mt-4 space-y-3">
            {socials.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center justify-between rounded-2xl border border-emerald-500/60 bg-emerald-800/50 px-4 py-3 text-sm font-semibold transition hover:bg-emerald-800"
              >
                <span>{item.name}</span>
                <span>{item.value}</span>
              </a>
            ))}
          </div>
          <p className="mt-6 rounded-2xl bg-amber-100 px-4 py-3 text-xs font-semibold text-amber-900">
            Catatan: Jangan kirim data sensitif pribadi di form ini.
          </p>
        </Card>
      </div>
    </Container>
  );
}


