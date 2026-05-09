import { NextResponse } from "next/server";

// Products API - Trả về sản phẩm mẫu
// (Model Product chưa có trong Prisma schema)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");

  const allProducts = [
    { id: "1", name: "Cà phê Sữa đá", price: 25000, category: { name: "Cà phê", slug: "ca-phe" }, images: [], stock: 100 },
    { id: "2", name: "Bạc xỉu", price: 30000, category: { name: "Cà phê", slug: "ca-phe" }, images: [], stock: 100 },
    { id: "3", name: "Trà đào cam sả", price: 35000, category: { name: "Trà sữa", slug: "tra-sua" }, images: [], stock: 80 },
    { id: "4", name: "Latte", price: 45000, category: { name: "Cà phê", slug: "ca-phe" }, images: [], stock: 50 },
    { id: "5", name: "Trà sữa trân châu", price: 30000, category: { name: "Trà sữa", slug: "tra-sua" }, images: [], stock: 60 },
    { id: "6", name: "Sinh tố bơ", price: 40000, category: { name: "Nước ép", slug: "nuoc-ep" }, images: [], stock: 30 },
  ];

  let filtered = allProducts;
  if (category) {
    filtered = allProducts.filter(p => p.category.slug === category);
  }

  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return NextResponse.json({
    products: paged,
    pagination: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    id: "mock-" + Date.now(),
    ...body,
  }, { status: 201 });
}
