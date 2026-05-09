import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const filterYear = searchParams.get('year');
    const filterMonth = searchParams.get('month');

    const types = ["Financial", "Operation", "AI Strategy", "Inventory", "Marketing", "HR"];
    const formats = ["PDF", "Excel", "Word", "CSV"];
    const titles = [
      "Báo cáo doanh thu tháng", 
      "Phân tích hiệu suất nhân sự", 
      "Dự báo tăng trưởng thị trường", 
      "Kiểm kê kho hàng định kỳ", 
      "Chiến lược Marketing", 
      "Đánh giá rủi ro AI"
    ];
    
    // Tạo seed giả để dữ liệu không bị đổi quá nhiều mỗi lần refresh (tuỳ chọn)
    const generated = [];
    for (let i = 1; i <= 200; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const format = i % 3 === 0 ? "Excel" : formats[Math.floor(Math.random() * formats.length)];
      const title = titles[Math.floor(Math.random() * titles.length)];
      
      const dateObj = new Date(Date.now() - Math.floor(Math.random() * 365) * 24 * 60 * 60 * 1000);
      const dd = dateObj.getDate().toString().padStart(2, '0');
      const mm = (dateObj.getMonth() + 1).toString().padStart(2, '0');
      const yyyy = dateObj.getFullYear();
      const dateStr = `Ngày ${dd}/${mm}/${yyyy}`;
      
      generated.push({ title, date: dateStr, format, type, month: mm, year: yyyy.toString() });
    }

    let result = generated;
    
    // Lọc Backend
    if (filterYear) {
      result = result.filter(r => r.year === filterYear);
    }
    if (filterMonth) {
      result = result.filter(r => r.month === filterMonth);
    }

    return NextResponse.json({ reports: result, total: result.length });
  } catch (error) {
    console.error("Reports API GET Error:", error);
    return NextResponse.json({ error: "Lỗi lấy dữ liệu báo cáo" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    
    // Mô phỏng AI đang phân tích dữ liệu và tạo báo cáo mất 1.5s
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const dateObj = new Date();
    const dd = dateObj.getDate().toString().padStart(2, '0');
    const mm = (dateObj.getMonth() + 1).toString().padStart(2, '0');
    const yyyy = dateObj.getFullYear();

    const newReport = {
      title: body.title || "Báo cáo phân tích AI tự động",
      date: `Ngày ${dd}/${mm}/${yyyy}`,
      format: "PDF",
      type: "AI Strategy",
      month: mm,
      year: yyyy.toString(),
      isNew: true // Đánh dấu để frontend highlight
    };

    return NextResponse.json({ success: true, report: newReport });
  } catch (error) {
    console.error("Reports API POST Error:", error);
    return NextResponse.json({ error: "Lỗi khởi tạo báo cáo mới" }, { status: 500 });
  }
}
