import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import sharp from "sharp";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.json();
    const { image } = formData; // base64 string

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Gỡ bỏ prefix base64 (ví dụ: data:image/png;base64,)
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    // Tạo tên file duy nhất
    const fileName = `avatar-${Date.now()}.webp`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    
    const filePath = path.join(uploadDir, fileName);

    // Xử lý ảnh bằng Sharp (resize và nén)
    await sharp(buffer)
      .resize(200, 200)
      .webp({ quality: 80 })
      .toFile(filePath);

    // Cập nhật database
    const avatarUrl = `/uploads/${fileName}`;
    try {
      await prisma.user.update({
        where: { email: session.user.email },
        data: { image: avatarUrl },
      });
    } catch (dbError) {
      console.warn("Update skipped for non-existent regular user (Mock Mode)", dbError);
    }

    return NextResponse.json({ url: avatarUrl });
  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json({ error: "Lỗi lưu file ảnh" }, { status: 500 });
  }
}
