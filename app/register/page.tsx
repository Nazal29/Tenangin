import { RegisterForm } from "@/components/forms/register-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export default function RegisterPage() {
  return (
    <Container className="py-12">
      <Card className="neo-card mx-auto max-w-2xl rounded-[30px]">
        <h1 className="text-4xl font-extrabold text-zinc-900">Daftar Tenang Aja</h1>
        <p className="mt-2 text-sm text-zinc-600">Bikin akun untuk mulai perjalanan self-growth kamu.</p>
        <div className="mt-6">
          <RegisterForm />
        </div>
      </Card>
    </Container>
  );
}

