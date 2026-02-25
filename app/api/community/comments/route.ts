import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { containsBannedWords, getBannedWordsHint } from "@/lib/moderation";
import { prisma } from "@/lib/prisma";
import { commentSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Login dulu buat komentar." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = commentSchema.parse(payload);

    if (containsBannedWords(parsed.content)) {
      return NextResponse.json({ error: getBannedWordsHint() }, { status: 400 });
    }

    const comment = await prisma.comment.create({
      data: {
        postId: parsed.postId,
        userId: session.user.id,
        content: parsed.content,
        anonymous: parsed.anonymous,
      },
    });

    return NextResponse.json({ success: true, comment }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Komentar belum valid.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


