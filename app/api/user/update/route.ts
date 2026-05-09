import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name } = await req.json();

    let updatedUser = null;
    try {
      updatedUser = await prisma.user.update({
        where: { email: session.user.email },
        data: { name },
      });
    } catch (dbError) {
      console.warn("Update skipped for non-existent regular user (Mock Mode)", dbError);
      updatedUser = { name, email: session.user.email }; // Trả về dạng giả lập
    }

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("Update User Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
