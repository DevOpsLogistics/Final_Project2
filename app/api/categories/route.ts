import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/categories - Lấy danh sách danh mục
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json(
      { error: "Lỗi khi lấy danh mục" },
      { status: 500 }
    );
  }
}

// POST /api/categories - Tạo danh mục mới (Admin)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const category = await prisma.category.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        image: body.image,
      },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Lỗi khi tạo danh mục" },
      { status: 500 }
    );
  }
}
