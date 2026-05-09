import { NextResponse } from "next/server";
import { getCafeData, CafeRecord } from "@/lib/excel";

/**
 * API Dự đoán doanh thu quán cà phê / trà sữa
 * 
 * Input (9 biến theo đề bài Project 3):
 * 1. avgPrice        - Giá trung bình 1 ly
 * 2. customersPerDay - Lượng khách/ngày
 * 3. location        - Vị trí (gần trường/dân cư/văn phòng)
 * 4. hasSeating      - Có chỗ ngồi không?
 * 5. hasDelivery     - Có delivery không?
 * 6. staffCount      - Số nhân viên
 * 7. allowStudentStudy - Có cho SV ngồi học lâu không?
 * 8. area            - Diện tích quán (m2)
 * 9. competitors     - Số đối thủ bán kính 500m
 * 
 * Output: Doanh thu/ngày và doanh thu/tháng
 * 
 * Mô hình: k-Nearest Neighbors Regression (k-NN) trên tập 301 bản ghi khảo sát thực tế
 */

// Encode biến phân loại thành số (one-hot / ordinal)
function encodeLocation(location: string): number {
  const normalized = location.toLowerCase();
  if (normalized.includes('trường') || normalized.includes('truong')) return 1;
  if (normalized.includes('dân cư') || normalized.includes('dan cu')) return 2;
  if (normalized.includes('văn phòng') || normalized.includes('van phong')) return 3;
  return 0;
}

// Chuẩn hóa min-max để các features có cùng scale
function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return (value - min) / (max - min);
}

// Tính khoảng cách Euclidean giữa 2 vector features đã chuẩn hóa
function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.pow(a[i] - b[i], 2);
  }
  return Math.sqrt(sum);
}

// Chuyển 1 bản ghi thành vector 9 features (all numeric)
function toFeatureVector(record: {
  avgPrice: number;
  customersPerDay: number;
  location: string;
  hasSeating: boolean;
  hasDelivery: boolean;
  staffCount: number;
  allowStudentStudy: boolean;
  area: number;
  competitors: number;
}): number[] {
  return [
    record.avgPrice,
    record.customersPerDay,
    encodeLocation(record.location),
    record.hasSeating ? 1 : 0,
    record.hasDelivery ? 1 : 0,
    record.staffCount,
    record.allowStudentStudy ? 1 : 0,
    record.area,
    record.competitors,
  ];
}

// Ước tính doanh thu/ngày cho 1 bản ghi dựa trên các biến
// Công thức: Doanh thu = Khách/ngày × Giá TB × hệ_số_điều_chỉnh
function estimateDailyRevenue(record: CafeRecord | {
  avgPrice: number;
  customersPerDay: number;
  location: string;
  hasSeating: boolean;
  hasDelivery: boolean;
  staffCount: number;
  allowStudentStudy: boolean;
  area: number;
  competitors: number;
}): number {
  let baseRevenue = record.customersPerDay * record.avgPrice;

  // Điều chỉnh theo vị trí
  const loc = record.location.toLowerCase();
  if (loc.includes('văn phòng') || loc.includes('van phong')) {
    baseRevenue *= 1.15; // Khu VP thường có sức chi lớn hơn
  } else if (loc.includes('dân cư') || loc.includes('dan cu')) {
    baseRevenue *= 1.05; // Khu dân cư ổn định
  }

  // Có chỗ ngồi → khách ở lâu hơn, chi tiêu thêm
  if (record.hasSeating) baseRevenue *= 1.1;

  // Có delivery → mở rộng tệp khách
  if (record.hasDelivery) baseRevenue *= 1.08;

  // Cho SV ngồi học → khách nhiều hơn nhưng chi tiêu thấp hơn
  if (record.allowStudentStudy) baseRevenue *= 1.03;

  // Đối thủ nhiều → chia sẻ khách hàng
  if (record.competitors > 5) {
    baseRevenue *= 0.92;
  } else if (record.competitors > 10) {
    baseRevenue *= 0.85;
  }

  return Math.round(baseRevenue);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      avgPrice,
      customersPerDay,
      location,
      hasSeating,
      hasDelivery,
      staffCount,
      allowStudentStudy,
      area,
      competitors,
    } = body;

    // Validate input
    if (!avgPrice || !customersPerDay) {
      return NextResponse.json(
        { error: "Vui lòng cung cấp ít nhất Giá trung bình và Lượng khách/ngày" },
        { status: 400 }
      );
    }

    // 1. Lấy dữ liệu khảo sát thực tế từ file Excel (301 bản ghi)
    const cafeData = getCafeData();
    
    if (!cafeData || cafeData.length === 0) {
      throw new Error("Dữ liệu Excel trống");
    }

    const totalRecords = cafeData.length;
    const dataSource = cafeData[0]?.dataSource || "Tập dữ liệu hệ thống";

    // 2. CHUẨN BỊ DỮ LIỆU CHO K-NN
    // Tính feature vectors cho tất cả bản ghi training
    const trainingVectors = cafeData.map(cafe => toFeatureVector(cafe));
    
    // Tính doanh thu ước tính cho mỗi bản ghi training
    const trainingRevenues = cafeData.map(cafe => estimateDailyRevenue(cafe));

    // Tìm min/max cho từng feature để chuẩn hóa
    const featureCount = trainingVectors[0].length;
    const mins: number[] = [];
    const maxs: number[] = [];
    for (let f = 0; f < featureCount; f++) {
      const vals = trainingVectors.map(v => v[f]);
      mins.push(Math.min(...vals));
      maxs.push(Math.max(...vals));
    }

    // Chuẩn hóa training vectors
    const normalizedTraining = trainingVectors.map(vec =>
      vec.map((val, i) => normalize(val, mins[i], maxs[i]))
    );

    // 3. K-NN REGRESSION
    // Tạo feature vector cho dữ liệu user nhập
    const userInput = {
      avgPrice: Number(avgPrice),
      customersPerDay: Number(customersPerDay),
      location: String(location || 'Gần khu vực trường học'),
      hasSeating: Boolean(hasSeating),
      hasDelivery: Boolean(hasDelivery),
      staffCount: Number(staffCount || 3),
      allowStudentStudy: Boolean(allowStudentStudy),
      area: Number(area || 50),
      competitors: Number(competitors || 3),
    };

    const userVector = toFeatureVector(userInput);
    const normalizedUser = userVector.map((val, i) => normalize(val, mins[i], maxs[i]));

    // Tìm k láng giềng gần nhất
    const k = Math.min(7, totalRecords);
    const distances = normalizedTraining.map((trainVec, idx) => ({
      index: idx,
      distance: euclideanDistance(normalizedUser, trainVec),
      revenue: trainingRevenues[idx],
      cafe: cafeData[idx],
    }));

    distances.sort((a, b) => a.distance - b.distance);
    const neighbors = distances.slice(0, k);

    // Weighted k-NN: trọng số = 1 / (distance + epsilon)
    const epsilon = 0.001;
    const totalWeight = neighbors.reduce((sum, n) => sum + (1 / (n.distance + epsilon)), 0);
    
    // Dự đoán doanh thu/ngày bằng trung bình có trọng số
    const predictedDailyRevenue = neighbors.reduce(
      (sum, n) => sum + (n.revenue * (1 / (n.distance + epsilon))),
      0
    ) / totalWeight;

    // Cũng dự đoán trực tiếp từ input user
    const userDirectRevenue = estimateDailyRevenue(userInput);

    // Kết quả cuối = trung bình giữa k-NN và công thức trực tiếp (ensemble)
    const finalDailyRevenue = Math.round((predictedDailyRevenue * 0.6) + (userDirectRevenue * 0.4));
    const finalMonthlyRevenue = finalDailyRevenue * 30;

    // 4. CHI PHÍ ƯỚC TÍNH
    const monthlyCogs = finalMonthlyRevenue * 0.35; // Nguyên vật liệu 35%
    const staffCost = userInput.staffCount * 7000000; // 7M/nhân viên
    const rentCost = userInput.area * 300000; // 300k/m2 tiền thuê
    const monthlyOperatingExp = staffCost + rentCost;
    const monthlyProfit = finalMonthlyRevenue - monthlyCogs - monthlyOperatingExp;
    const profitMargin = finalMonthlyRevenue > 0 ? (monthlyProfit / finalMonthlyRevenue) * 100 : 0;

    // 5. SINH INSIGHT
    const nearestCafe = neighbors[0].cafe;
    const avgNeighborCustomers = Math.round(
      neighbors.reduce((sum, n) => sum + n.cafe.customersPerDay, 0) / k
    );

    const insight = `Hệ thống đã phân tích ${totalRecords} bản ghi từ "${dataSource}". `
      + `Quán gần nhất trong dữ liệu có ${nearestCafe.customersPerDay} khách/ngày tại "${nearestCafe.location}" `
      + `(${nearestCafe.hasSeating ? 'có' : 'không có'} chỗ ngồi, ${nearestCafe.hasDelivery ? 'có' : 'không có'} delivery). `
      + `Trung bình ${k} quán tương đồng nhất có ${avgNeighborCustomers} khách/ngày. `
      + `${userInput.competitors > 5 ? 'Cảnh báo: Khu vực có nhiều đối thủ cạnh tranh (' + userInput.competitors + ' quán), cần chiến lược khác biệt.' : ''}`;

    return NextResponse.json({
      // Doanh thu
      predictedDailyRevenue: finalDailyRevenue,
      predictedMonthlyRevenue: finalMonthlyRevenue,
      // Chi phí
      cogs: Math.round(monthlyCogs),
      staffCost: Math.round(staffCost),
      rentCost: Math.round(rentCost),
      operatingExp: Math.round(monthlyOperatingExp),
      // Lợi nhuận
      predictedProfit: Math.round(monthlyProfit),
      profitMargin: parseFloat(profitMargin.toFixed(1)),
      // Thông tin model
      insight: insight,
      modelType: "k-Nearest Neighbors Regression (k=" + k + ")",
      dataPoints: totalRecords,
      // Top 3 neighbors gần nhất (để hiển thị tham khảo)
      similarCafes: neighbors.slice(0, 3).map(n => ({
        location: n.cafe.location,
        customersPerDay: n.cafe.customersPerDay,
        avgPrice: n.cafe.avgPrice,
        area: n.cafe.area,
        estimatedDailyRevenue: n.revenue,
      })),
    });

  } catch (error) {
    console.error("Predict API Error:", error);
    return NextResponse.json({ error: "Lỗi xử lý dữ liệu" }, { status: 500 });
  }
}
