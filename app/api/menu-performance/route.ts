import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const menuItems = [
    { id: 1, name: "Cà phê Sữa đá", category: "Coffee", sales: 450, margin: "75%", status: "Bán chạy" },
    { id: 2, name: "Bạc xỉu", category: "Coffee", sales: 320, margin: "72%", status: "Ổn định" },
    { id: 3, name: "Trà đào cam sả", category: "Tea", sales: 210, margin: "68%", status: "Cần tối ưu" },
    { id: 4, name: "Croissant", category: "Pastry", sales: 95, margin: "45%", status: "Bán chậm" },
    { id: 5, name: "Latte máy", category: "Coffee", sales: 150, margin: "65%", status: "Ổn định" },
  ];

  return NextResponse.json(menuItems);
}
