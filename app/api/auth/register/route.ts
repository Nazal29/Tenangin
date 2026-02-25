import { NextResponse } from "next/server";
import { hash } from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = registerSchema.parse(payload);

    const existingUser = await prisma.user.findUnique({
      where: { email: parsed.email },
      select: { id: true },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 409 });
    }

    const passwordHash = await hash(parsed.password, 12);

    await prisma.user.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        passwordHash,
        profile: {
          create: {
            nickname: parsed.nickname,
            ageRange: parsed.ageRange,
            preferences: JSON.stringify(parsed.preferences),
            anonymousMode: parsed.anonymousMode,
          },
        },
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Data registrasi belum valid.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}


