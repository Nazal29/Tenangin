import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { voteSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Login dulu buat kasih dukungan." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = voteSchema.parse(payload);

    const existing = await prisma.vote.findUnique({
      where: {
        postId_userId: {
          postId: parsed.postId,
          userId: session.user.id,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ success: true, message: "Kamu sudah dukung postingan ini." });
    }

    await prisma.$transaction([
      prisma.vote.create({
        data: {
          postId: parsed.postId,
          userId: session.user.id,
          value: 1,
        },
      }),
      prisma.communityPost.update({
        where: { id: parsed.postId },
        data: {
          supportCount: {
            increment: 1,
          },
        },
      }),
    ]);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Gagal menambah dukungan.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


