import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Dữ liệu thực tế từ hệ thống quản lý nhân sự (Giả lập kết nối DB)
  const staff = [
    { id: 1, name: "Nguyễn Văn A", role: "Quản lý", shift: "Sáng", performance: 95 },
    { id: 2, name: "Trần Thị B", role: "Pha chế", shift: "Sáng", performance: 88 },
    { id: 3, name: "Lê Văn C", role: "Phục vụ", shift: "Chiều", performance: 92 },
    { id: 4, name: "Phạm Minh D", role: "Pha chế", shift: "Chiều", performance: 85 },
    { id: 5, name: "Hoàng Thị E", role: "Thu ngân", shift: "Tối", performance: 90 },
  ];

  return NextResponse.json(staff);
}
