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
    { id: 6, name: "Cà phê đen đá", category: "Coffee", sales: 380, margin: "80%", status: "Bán chạy" },
    { id: 7, name: "Cappuccino", category: "Coffee", sales: 180, margin: "60%", status: "Ổn định" },
    { id: 8, name: "Americano", category: "Coffee", sales: 250, margin: "85%", status: "Bán chạy" },
    { id: 9, name: "Cold Brew", category: "Coffee", sales: 190, margin: "70%", status: "Ổn định" },
    { id: 10, name: "Caramel Macchiato", category: "Coffee", sales: 140, margin: "62%", status: "Cần tối ưu" },
    { id: 11, name: "Phindi Hạnh Nhân", category: "Coffee", sales: 220, margin: "68%", status: "Bán chạy" },
    { id: 12, name: "Cà phê cốt dừa", category: "Coffee", sales: 310, margin: "70%", status: "Bán chạy" },
    { id: 13, name: "Trà vải", category: "Tea", sales: 180, margin: "65%", status: "Ổn định" },
    { id: 14, name: "Trà sen vàng", category: "Tea", sales: 240, margin: "70%", status: "Bán chạy" },
    { id: 15, name: "Trà thạch đào", category: "Tea", sales: 160, margin: "65%", status: "Ổn định" },
    { id: 16, name: "Trà xanh Macchiato", category: "Tea", sales: 150, margin: "60%", status: "Cần tối ưu" },
    { id: 17, name: "Hồng trà sữa", category: "Tea", sales: 290, margin: "75%", status: "Bán chạy" },
    { id: 18, name: "Lục trà", category: "Tea", sales: 120, margin: "80%", status: "Bán chậm" },
    { id: 19, name: "Sinh tố bơ", category: "Fruit", sales: 110, margin: "50%", status: "Ổn định" },
    { id: 20, name: "Nước cam tươi", category: "Fruit", sales: 200, margin: "55%", status: "Ổn định" },
    { id: 21, name: "Nước ép táo", category: "Fruit", sales: 90, margin: "50%", status: "Bán chậm" },
    { id: 22, name: "Tiramisu", category: "Pastry", sales: 85, margin: "40%", status: "Bán chậm" },
    { id: 23, name: "Mousse trà xanh", category: "Pastry", sales: 70, margin: "42%", status: "Cần tối ưu" },
    { id: 24, name: "Bánh phô mai", category: "Pastry", sales: 110, margin: "45%", status: "Ổn định" },
    { id: 25, name: "Red Velvet", category: "Pastry", sales: 60, margin: "38%", status: "Bán chậm" },
    { id: 26, name: "Bánh mì que", category: "Pastry", sales: 350, margin: "55%", status: "Bán chạy" },
    { id: 27, name: "Cacao nóng", category: "Other", sales: 130, margin: "60%", status: "Ổn định" },
    { id: 28, name: "Matcha đá xay", category: "Other", sales: 170, margin: "55%", status: "Ổn định" },
    { id: 29, name: "Chanh sả tuyết", category: "Other", sales: 140, margin: "65%", status: "Cần tối ưu" },
    { id: 30, name: "Sữa chua hạt đác", category: "Other", sales: 160, margin: "50%", status: "Ổn định" },
  ];

  return NextResponse.json(menuItems);
}
