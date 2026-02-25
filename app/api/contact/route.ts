import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.parse(payload);

    return NextResponse.json(
      {
        success: true,
        message: "Pesan terkirim.",
        data: {
          name: parsed.name,
          contact: parsed.contact,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Input belum valid. Cek lagi form kamu.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
