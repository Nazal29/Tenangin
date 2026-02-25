import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { containsBannedWords, getBannedWordsHint } from "@/lib/moderation";
import { prisma } from "@/lib/prisma";
import { communityPostSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Login dulu buat posting." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = communityPostSchema.parse(payload);

    if (containsBannedWords(`${parsed.title} ${parsed.content}`)) {
      return NextResponse.json({ error: getBannedWordsHint() }, { status: 400 });
    }

    const post = await prisma.communityPost.create({
      data: {
        userId: session.user.id,
        title: parsed.title,
        content: parsed.content,
        category: parsed.category,
        moodTag: parsed.moodTag,
        anonymous: parsed.anonymous,
      },
    });

    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Postingan belum valid.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


