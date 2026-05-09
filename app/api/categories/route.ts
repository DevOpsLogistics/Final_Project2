import { NextResponse } from "next/server";

// Categories API - Trả về danh mục đồ uống mẫu
// (Model Category chưa có trong Prisma schema)
export async function GET() {
  const categories = [
    { id: "1", name: "Cà phê", slug: "ca-phe", description: "Các loại cà phê truyền thống và hiện đại", _count: { products: 12 } },
    { id: "2", name: "Trà sữa", slug: "tra-sua", description: "Trà sữa các loại", _count: { products: 8 } },
    { id: "3", name: "Nước ép", slug: "nuoc-ep", description: "Nước ép trái cây tươi", _count: { products: 6 } },
    { id: "4", name: "Bánh ngọt", slug: "banh-ngot", description: "Bánh và snack kèm đồ uống", _count: { products: 5 } },
  ];

  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    id: "mock-" + Date.now(),
    name: body.name,
    slug: body.slug,
    description: body.description,
  }, { status: 201 });
}
