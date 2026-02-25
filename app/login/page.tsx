import { LoginForm } from "@/components/forms/login-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export default function LoginPage() {
  return (
    <Container className="py-12">
      <Card className="neo-card mx-auto max-w-lg rounded-[30px]">
        <h1 className="text-4xl font-extrabold text-zinc-900">Masuk ke Tenang Aja</h1>
        <p className="mt-2 text-sm text-zinc-600">Masuk buat lanjut pantau mood, quest, dan progress levelmu.</p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </Card>
    </Container>
  );
}

