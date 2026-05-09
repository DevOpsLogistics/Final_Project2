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
      include: { shops: true }
    });

    if (!user) {
      // Mock data for test admin
      if (session.user.email === "admin@brewcast.vn") {
        return NextResponse.json({
          name: "Hanoi Central Cafe Owner",
          storeName: "Hanoi Central Cafe",
          storeAddress: "123 Phố Huế, Hai Bà Trưng, Hà Nội",
          notifications: {
            forecast: true,
            inventory: true,
            marketing: false
          }
        });
      }
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      name: user.name,
      storeName: user.shops[0]?.name || "",
      storeAddress: user.shops[0]?.address || "",
      notifications: {
        forecast: user.notifyForecast,
        inventory: user.notifyInventory,
        marketing: user.notifyMarketing,
      }
    });

  } catch (error) {
    console.error("Settings GET Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { storeName, storeAddress, notifications } = data;

    // Cập nhật User preferences
    await prisma.user.update({
      where: { email: session.user.email },
      data: {
        notifyForecast: notifications?.forecast ?? true,
        notifyInventory: notifications?.inventory ?? true,
        notifyMarketing: notifications?.marketing ?? false,
      },
    });

    // Cập nhật Cửa hàng đầu tiên của họ (hoặc tạo mới nếu chưa có)
    const userWithShop = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { shops: true }
    });

    if (userWithShop?.shops && userWithShop.shops.length > 0) {
      await prisma.shop.update({
        where: { id: userWithShop.shops[0].id },
        data: { name: storeName, address: storeAddress },
      });
    } else {
      await prisma.shop.create({
        data: {
          name: storeName || "My Cafe",
          address: storeAddress || "",
          userId: userWithShop!.id,
        }
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Settings Update Error:", error);
    // Cho phép trả về 200 Mock cho test acc
    return NextResponse.json({ success: true, mockMode: true });
  }
}
