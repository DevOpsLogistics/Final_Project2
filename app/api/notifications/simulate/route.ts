import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const SIMULATED_ALERTS = [
  { title: "Dự báo tăng trưởng 📈", message: "Cuối tuần này có thể lượng khách sẽ tăng 20% do thời tiết dịu mát. Hãy chuẩn bị đủ nhân sự!", type: "forecast" },
  { title: "Cảnh báo tồn kho ⚠️", message: "Nguyên liệu 'Sữa tươi thanh trùng' chỉ còn đủ dùng trong 2 ngày. Hệ thống đã tiến cử đơn nhập.", type: "inventory" },
  { title: "Insight Marketing 💡", message: "Giờ vàng 14:00 - 16:00 đang trống khách. Một khuyến mãi Flash Sale có thể tăng 15% doanh thu hôm nay.", type: "marketing" },
  { title: "Kết quả ngày hôm qua 📊", message: "Ngày hôm qua bạn đã vượt chỉ tiêu 112% doanh thu dự kiến. Kỷ lục mới tại chi nhánh Hà Nội!", type: "forecast" },
];

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) return NextResponse.json({ success: false, reason: "Mock user" });

    // Lấy ngẫu nhiên 1 thông báo
    const randomAlert = SIMULATED_ALERTS[Math.floor(Math.random() * SIMULATED_ALERTS.length)];

    // Check preferences (chỉ gửi nếu user bật tùy chọn loại này)
    if (randomAlert.type === "forecast" && !user.notifyForecast) return NextResponse.json({ skipped: true });
    if (randomAlert.type === "inventory" && !user.notifyInventory) return NextResponse.json({ skipped: true });
    if (randomAlert.type === "marketing" && !user.notifyMarketing) return NextResponse.json({ skipped: true });

    const notification = await prisma.notification.create({
      data: {
        userId: user.id,
        title: randomAlert.title,
        message: randomAlert.message,
        type: randomAlert.type,
      }
    });

    return NextResponse.json({ success: true, notification });
  } catch (error) {
    console.error("Simulate Notification Error:", error);
    return NextResponse.json({ success: false, error: "Lỗi kết nối DB" }, { status: 500 });
  }
}
