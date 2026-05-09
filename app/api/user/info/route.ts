import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { 
        shops: {
          select: {
            id: true,
            name: true,
            address: true,
          }
        } 
      }
    });

    if (!user) {
        // Mock fallback for test admin
        if (session.user.email === "admin@brewcast.vn") {
            return NextResponse.json({
                name: "Hanoi Central Cafe",
                email: "admin@brewcast.vn",
                shops: [{ id: "mock1", name: "Hanoi Central Cafe", address: "Hoàn Kiếm" }]
            });
        }
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Nếu user chưa có shop nào, tạo 1 cái mặc định
    if (user.shops.length === 0) {
      const defaultShop = await prisma.shop.create({
        data: {
          name: user.name || "Cửa hàng của tôi",
          address: "Chưa thiết lập",
          userId: user.id
        }
      });
      user.shops.push(defaultShop);
    }

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      shops: user.shops,
    });
  } catch (error) {
    console.error("User Info GET Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
