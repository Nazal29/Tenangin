import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { moodSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Harus login dulu." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = moodSchema.parse(payload);

    const entry = await prisma.moodEntry.create({
      data: {
        userId: session.user.id,
        mood: parsed.mood,
        energy: parsed.energy,
        note: parsed.note,
      },
    });

    return NextResponse.json({ success: true, entry }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Input mood belum valid.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


