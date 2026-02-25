import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { contentCompletionSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Login dulu buat klaim XP konten." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = contentCompletionSchema.parse(payload);

    const existing = await prisma.contentCompletion.findUnique({
      where: {
        userId_contentType_contentId: {
          userId: session.user.id,
          contentType: parsed.contentType,
          contentId: parsed.contentId,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ success: true, message: "XP konten ini sudah pernah diklaim." });
    }

    const completion = await prisma.contentCompletion.create({
      data: {
        userId: session.user.id,
        contentType: parsed.contentType,
        contentId: parsed.contentId,
        xpEarned: 20,
      },
    });

    return NextResponse.json({ success: true, completion }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Gagal klaim XP konten.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


