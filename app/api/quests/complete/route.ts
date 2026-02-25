import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStartOfWeek } from "@/lib/utils";
import { questCompletionSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Login dulu buat claim quest." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = questCompletionSchema.parse(payload);

    const quest = await prisma.quest.findUnique({ where: { id: parsed.questId } });
    if (!quest || !quest.active) {
      return NextResponse.json({ error: "Quest tidak ditemukan." }, { status: 404 });
    }

    const now = new Date();
    const periodKey =
      quest.type === "DAILY"
        ? now.toISOString().slice(0, 10)
        : getStartOfWeek(now).toISOString().slice(0, 10);

    const existing = await prisma.questCompletion.findUnique({
      where: {
        userId_questId_periodKey: {
          userId: session.user.id,
          questId: parsed.questId,
          periodKey,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ success: true, message: "Quest periode ini sudah selesai." });
    }

    const completion = await prisma.questCompletion.create({
      data: {
        userId: session.user.id,
        questId: parsed.questId,
        periodKey,
      },
    });

    return NextResponse.json({ success: true, completion }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Gagal menyelesaikan quest.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


