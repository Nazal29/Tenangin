import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { scoreToCategory } from "@/lib/test-data";
import { testSubmitSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Harus login dulu." }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = testSubmitSchema.parse(payload);

    const score = parsed.answers.reduce((acc, value) => acc + value, 0);
    const category = scoreToCategory(score, parsed.answers.length);

    const result = await prisma.testResult.create({
      data: {
        userId: session.user.id,
        testType: parsed.testType,
        score,
        category,
        answers: JSON.stringify(parsed.answers),
      },
    });

    return NextResponse.json({ success: true, result }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Jawaban tes belum valid.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


