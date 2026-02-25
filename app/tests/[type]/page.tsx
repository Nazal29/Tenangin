import { notFound } from "next/navigation";

import { SimpleTestForm } from "@/components/forms/simple-test-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Tabs } from "@/components/ui/tabs";
import { testDefinitions } from "@/lib/test-data";

const tabItems = [
  { href: "/tests/anxiety", label: "Anxiety" },
  { href: "/tests/stress", label: "Stress" },
  { href: "/tests/burnout", label: "Burnout" },
  { href: "/tests/history", label: "Riwayat" },
];

export default function TestTypePage({ params }: { params: { type: string } }) {
  const config = testDefinitions[params.type];

  if (!config) {
    notFound();
  }

  return (
    <Container className="py-12">
      <Tabs active={`/tests/${params.type}`} items={tabItems} />
      <Card className="mt-4 rounded-[30px]">
        <h1 className="text-3xl font-extrabold text-zinc-900">{config.title}</h1>
        <p className="mt-2 text-sm text-zinc-600">Jawab berdasarkan kondisi 2 minggu terakhir, jujur dan santai.</p>
        <div className="mt-5">
          <SimpleTestForm questions={config.questions} />
        </div>
      </Card>
    </Container>
  );
}
