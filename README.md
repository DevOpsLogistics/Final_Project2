# BrewCast - Hệ thống Quản trị & Dự báo Doanh thu F&B bằng AI

## Giới thiệu (Introduction)
**BrewCast** là một nền tảng quản trị thông minh dành riêng cho mô hình kinh doanh F&B (Cà phê, Trà sữa). Hệ thống tích hợp Trí tuệ Nhân tạo (AI) để dự đoán doanh thu dựa trên dữ liệu lịch sử và các yếu tố ngoại cảnh (thời tiết, sự kiện, giá nguyên liệu). Bên cạnh đó, BrewCast cung cấp các công cụ quản lý toàn diện bao gồm: nhân sự, thực đơn, tồn kho, và các báo cáo phân tích tài chính sâu sắc.

## Tính năng nổi bật (Key Features)

### 1. Dự báo Doanh thu bằng AI (Prediction Lab)
- Sử dụng thuật toán K-Nearest Neighbors (KNN) để dự đoán chính xác doanh thu.
- Tiếp nhận 9 biến số đầu vào linh hoạt (Ví dụ: Nhiệt độ, Lượng mưa, Sự kiện, Chương trình khuyến mãi, Vị trí...).
- Cung cấp mô phỏng doanh thu theo thời gian thực (Real-time simulation).
- Tích hợp dữ liệu lịch sử thực tế của quán làm bộ dữ liệu huấn luyện (Dataset).

### 2. Quản lý Tồn kho (Inventory Management)
- Theo dõi trạng thái nguyên liệu (Cà phê, Sữa, Trà, Vật dụng...) theo thời gian thực.
- Cảnh báo các mặt hàng "Sắp hết" hoặc "Cảnh báo".
- **AI Gợi ý nhập hàng**: Khuyến nghị số lượng cần nhập dựa trên dự báo doanh thu của tuần tới.
- Nút bấm tạo tự động Đơn nhập hàng ra định dạng Excel chuẩn để gửi trực tiếp cho nhà cung cấp.

### 3. Hiệu suất Thực đơn (Menu Performance)
- Theo dõi doanh số bán ra của hàng chục món đồ uống/bánh ngọt.
- Tự động tính toán biên lợi nhuận (Margin) và phân loại trạng thái: Bán chạy, Ổn định, Cần tối ưu, Bán chậm.
- Xuất dữ liệu báo cáo chất lượng menu ra file Excel hoặc PDF.

### 4. Quản lý Nhân sự (Staffing)
- Quản lý danh sách quy mô lớn (200+ nhân viên) với tính năng Phân trang (Pagination) mượt mà.
- Đánh giá chỉ số hiệu suất nhân sự (Performance) và phân bổ ca trực.
- Bảng điều khiển thống kê tổng quan: Tổng nhân sự, Nhân sự đang làm việc, Tỷ lệ chi phí nhân sự.

### 5. Báo cáo Phân tích (Reports & Analytics)
- Giao diện trực quan duyệt qua hàng trăm báo cáo đã lưu.
- Bộ lọc động theo Tháng/Năm.
- Tính năng **"Yêu cầu báo cáo mới"** giao tiếp với AI, mô phỏng quá trình tạo lập và làm nổi bật báo cáo vừa được tạo.

### 6. Bảo mật & Phân quyền (Authentication)
- Đăng ký, Đăng nhập an toàn qua hệ thống phiên (sessions).
- Tích hợp kết nối cơ sở dữ liệu MongoDB an toàn.
- Middleware bảo vệ các tuyến đường (routes), ngăn chặn truy cập trái phép vào trang điều khiển (Dashboard).

---

## Công nghệ sử dụng (Tech Stack)

### Frontend
- **Next.js 14+ (App Router)**: Framework React mạnh mẽ nhất hiện nay, hỗ trợ Server Components.
- **React 18**: Quản lý State, Effect, và UI Hooks.
- **Tailwind CSS**: Utility-first CSS framework để xây dựng UI/UX tùy chỉnh, chuẩn "Genshin Theme" đẹp mắt.
- **TypeScript**: Giúp code chặt chẽ, phát hiện lỗi sớm.

### Backend & Database
- **Next.js API Routes**: Xây dựng backend nội bộ ngay trong Next.js.
- **MongoDB (Atlas)**: Cơ sở dữ liệu NoSQL lưu trữ người dùng và dữ liệu dự báo.
- **Prisma ORM**: Quản lý schema database và giao tiếp với MongoDB an toàn, chặt chẽ.
- **NextAuth.js (v5)**: Quản lý Authentication (Credentials Provider), mã hóa mật khẩu bằng `bcryptjs`.

### Thuật toán & Tiện ích
- **K-Nearest Neighbors (KNN) Regression**: Code thuần bằng TypeScript/JavaScript để tính toán khoảng cách vector đa chiều.
- **xlsx**: Thư viện xuất dữ liệu ra file Excel.
- **jspdf** & **jspdf-autotable**: Thư viện xuất báo cáo PDF tự động.

---

## Cài đặt và Chạy dự án (Installation & Running)

### 1. Yêu cầu hệ thống
- **Node.js** (Phiên bản v18.x trở lên).
- Một trình quản lý gói: `npm` hoặc `yarn`.
- Tài khoản MongoDB Atlas (hoặc cơ sở dữ liệu MongoDB Local đang chạy).

### 2. Các bước cài đặt

**Bước 1:** Clone dự án về máy của bạn:
```bash
git clone <your-repo-url>
cd Project2
```

**Bước 2:** Cài đặt các gói phụ thuộc (Dependencies):
```bash
npm install
```

**Bước 3:** Thiết lập biến môi trường. Tạo một file `.env` ở thư mục gốc của dự án và điền các thông tin:
```env
# Chuỗi kết nối MongoDB (Thay thông tin của bạn vào)
DATABASE_URL="mongodb+srv://<username>:<password>@cluster.mongodb.net/brewcast?retryWrites=true&w=majority"

# Chuỗi bí mật để mã hóa Session (Có thể tạo bằng lệnh: openssl rand -base64 32)
NEXTAUTH_SECRET="your-super-secret-key-for-nextauth"

# Tên miền mặc định khi chạy local
NEXTAUTH_URL="http://localhost:3000"
```

**Bước 4:** Khởi tạo Prisma và đẩy schema lên cơ sở dữ liệu:
```bash
npx prisma generate
npx prisma db push
```

### 3. Chạy môi trường phát triển (Development)
Sau khi hoàn tất, chạy lệnh:
```bash
npm run dev
```
Truy cập **[http://localhost:3000](http://localhost:3000)** trên trình duyệt. Hãy tạo một tài khoản (Sign Up) và đăng nhập để trải nghiệm hệ thống!

### 4. Build môi trường sản phẩm (Production)
Để deploy dự án lên host (như Vercel, VPS), sử dụng lệnh:
```bash
npm run build
npm run start
```

---

## Giải thích Thuật toán AI (KNN Regression)

Thuật toán **K-Nearest Neighbors (K-Láng giềng gần nhất)** được BrewCast triển khai ở Backend (`app/api/predict/route.ts`) hoạt động theo 4 bước logic:

1. **Chuẩn hóa dữ liệu (Min-Max Scaling)**: 
   - Các giá trị đầu vào có đơn vị khác nhau (như nhiệt độ 35°C, ngân sách marketing 500,000đ) đều được chuẩn hóa đưa về thang đo từ `[0, 1]` để tránh việc một biến có giá trị lớn làm lu mờ các biến nhỏ.
2. **Cấp trọng số (Feature Weights)**: 
   - Không phải biến nào cũng quan trọng như nhau. Hệ thống gán trọng số cho từng biến. Ví dụ: *Sự kiện xung quanh* có trọng số cực cao (`x3`), *Nhiệt độ* (`x1.5`), trong khi các biến khác chỉ là `x1.0`.
3. **Tính khoảng cách (Euclidean Distance)**: 
   - Mỗi ngày trong lịch sử là một vector đa chiều. Thuật toán tính toán khoảng cách hình học giữa bộ 9 thông số của ngày muốn dự báo so với tất cả các bản ghi trong quá khứ.
4. **Trung bình có trọng số (Inverse Distance Weighting)**: 
   - Hệ thống lọc ra `K=3` ngày có điều kiện giống nhất (khoảng cách nhỏ nhất) trong quá khứ.
   - Doanh thu dự báo là điểm trung bình doanh thu của 3 ngày này, tuy nhiên những ngày giống *sát* nhất sẽ đóng góp phần trăm cao hơn vào kết quả cuối cùng.

> Cảm ơn bạn đã quan tâm đến **BrewCast** - Hệ thống mang trí tuệ dữ liệu vào nghệ thuật kinh doanh đồ uống!
