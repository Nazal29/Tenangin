import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reportSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Login dulu buat report." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = reportSchema.parse(payload);

    if (!parsed.postId && !parsed.commentId) {
      return NextResponse.json({ error: "Target report belum dipilih." }, { status: 400 });
    }

    await prisma.report.create({
      data: {
        userId: session.user.id,
        postId: parsed.postId,
        commentId: parsed.commentId,
        reason: parsed.reason,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Report belum valid.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


