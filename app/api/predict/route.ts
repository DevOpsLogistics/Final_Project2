import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { footTraffic, conversionRate, avgOrderValue, marketingBudget } = body;

    if (!footTraffic || !conversionRate || !avgOrderValue) {
      return NextResponse.json(
        { error: "Vui lòng cung cấp đủ biến số đầu vào" },
        { status: 400 }
      );
    }

    // AI MOCK LOGIC (Thuật toán giả lập phân tích dữ liệu)
    
    // 1. Tính toán khách hàng thực tế (Daily)
    // Tỉ lệ chuyển đổi = (conversionRate / 100)
    // Marketing tăng lượng khách dựa trên budget (Giả sử 1tr mang về thêm 50 khách)
    const extraTraffic = (marketingBudget || 0) * 50; 
    const totalTraffic = footTraffic + extraTraffic;
    
    // Khách mua hàng thực tế
    const actualCustomers = Math.floor(totalTraffic * (conversionRate / 100));

    // 2. Tính toán Doanh Thu (Hàng tháng = x30 ngày)
    // Coi số liệu input là số đo 1 ngày
    const dailyRevenue = actualCustomers * avgOrderValue;
    const monthlyRevenue = dailyRevenue * 30;

    // 3. Tính toán Chi phí
    // - COGS (Giá vốn hàng bán / Nguyên vật liệu): Tỉ lệ trung bình ngành F&B là 30-35%
    const cogsRate = 0.32; 
    const monthlyCogs = monthlyRevenue * cogsRate;

    // - Chi phí vận hành (Mặt bằng, nhân viên, điện nước...): Giả sử cố định 100.000.000 vnđ + marketing
    const fixedOperatingCost = 80000000;
    const monthlyOperatingExp = fixedOperatingCost + ((marketingBudget || 0) * 1000000 * 30); // Giả sử budget là budget/ngày

    // 4. Lợi nhuận
    const monthlyProfit = monthlyRevenue - monthlyCogs - monthlyOperatingExp;
    
    // 5. Lãi suất (Profit Margin)
    const profitMargin = monthlyRevenue > 0 ? (monthlyProfit / monthlyRevenue) * 100 : 0;

    // Insights AI (Giả lập)
    let insight = "Hoạt động kinh doanh ổn định.";
    if (profitMargin > 30) {
      insight = `Với tỷ lệ chuyển đổi ${conversionRate}%, mỗi khách vãng lai mang lại lợi nhuận biên khoảng ${Math.floor(monthlyProfit / (totalTraffic * 30))}đ. Việc đẩy mạnh ngân sách marketing hiện tại đang đem lại ROCE (Return on Capital Employed) tuyệt vời.`;
    } else if (profitMargin < 15 && profitMargin > 0) {
      insight = `Lãi suất gộp đang ở mức thấp (${profitMargin.toFixed(1)}%). Dữ liệu AI gợi ý bạn nên xem xét lại chiến lược Cost of Goods Sold (Nguyên vật liệu) hoặc tăng quy mô marketing để tối ưu chi phí mặt bằng.`;
    } else if (monthlyProfit < 0) {
      insight = `CẢNH BÁO: Thuật toán dự báo dòng tiền âm. Tỷ lệ chuyển đổi ${conversionRate}% chưa đủ bù đắp chi phí cố định hiện tại.`;
    }

    // Trả về kết quả
    const result = {
      predictedRevenue: monthlyRevenue,
      predictedProfit: monthlyProfit,
      cogs: monthlyCogs,
      operatingExp: monthlyOperatingExp,
      profitMargin: profitMargin,
      insight: insight
    };

    // LƯU Ý: Khi nào bạn gắn MongoDB URI thì bật phần này lên để lưu vào DB
    // await prisma.prediction.create({
    //   data: {
    //     ...body,
    //     ...result,
    //     // Giả lập ID shop đầu tiên
    //     // shopId: "MONGO_ID_HERE" 
    //   }
    // });

    return NextResponse.json(result);
    
  } catch (error) {
    console.error("Predict API Error:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi hệ thống" },
      { status: 500 }
    );
  }
}
