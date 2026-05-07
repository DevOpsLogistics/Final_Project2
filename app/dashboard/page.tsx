"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import DashboardContainer from "@/components/layout/DashboardContainer";

const BANNERS = [
  {
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=2070",
    title: "Sự kết hợp giữa nghệ thuật & dữ liệu.",
    description: "Hệ thống AI đã học được thói quen của khách hàng khu vực Hoàn Kiếm, giúp bạn tối ưu hóa 20% chi phí vận hành.",
    href: "/dashboard/revenue"
  },
  {
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070",
    title: "Dự báo chính xác, kinh doanh bền vững.",
    description: "Tăng tỷ lệ giữ chân khách hàng lên 15% thông qua các gợi ý chương trình khách hàng thân thiết được cá nhân hóa.",
    href: "/simulator"
  },
  {
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=2070",
    title: "Tối ưu hóa thực đơn mỗi ngày.",
    description: "Phân tích món bán chạy và món tồn kho để điều chỉnh giá bán và nhập hàng một cách khoa học nhất.",
    href: "/dashboard/menu"
  }
];

// Animated Counter Component
function AnimatedCounter({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function: easeOutExpo
      const easing = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(Math.floor(easing * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return <span className="tabular-nums">{displayValue.toLocaleString()}đ</span>;
}

export default function DashboardPage() {
  const [data, setData] = useState({
    revenue: {
      totalForecast: 96420000,
      trendPercentage: 12.4,
      isPositive: true,
    },
    cafes: [] as any[]
  });

  const [isLoading, setIsLoading] = useState(true);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [dashRes, cafeRes] = await Promise.all([
          fetch("/api/dashboard"),
          fetch("/api/cafes")
        ]);
        
        const dashJson = await dashRes.json();
        const cafeJson = await cafeRes.json();
        
        const cafes = (cafeJson && cafeJson.length > 0) ? cafeJson : [
          { id: 1, location: "Quận Hoàn Kiếm, Hà Nội", customersPerDay: 450, avgPrice: 45000, area: 120, staffCount: 5, competitors: 12 },
          { id: 2, location: "Quận 1, TP. Hồ Chí Minh", customersPerDay: 320, avgPrice: 55000, area: 85, staffCount: 4, competitors: 8 },
          { id: 3, location: "Quận 3, TP. Hồ Chí Minh", customersPerDay: 280, avgPrice: 42000, area: 150, staffCount: 6, competitors: 4 },
          { id: 4, location: "Quận Tây Hồ, Hà Nội", customersPerDay: 190, avgPrice: 65000, area: 200, staffCount: 8, competitors: 2 }
        ];

        setData({
          ...dashJson,
          cafes: cafes
        });
      } catch (error) {
        console.error("Dashboard Fetch Error:", error);
        setData(prev => ({
          ...prev,
          cafes: [
            { id: 1, location: "Quận Hoàn Kiếm, Hà Nội", customersPerDay: 450, avgPrice: 45000, area: 120, staffCount: 5, competitors: 12 },
            { id: 2, location: "Quận 1, TP. Hồ Chí Minh", customersPerDay: 320, avgPrice: 55000, area: 85, staffCount: 4, competitors: 8 }
          ]
        }));
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Auto-scroll banner logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <DashboardContainer>
      <main className={`flex-1 pt-32 px-0 pb-0 overflow-y-auto transition-opacity duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'} flex flex-col`}>
        <div className="flex-1 px-8">
          <header className="mb-12">
            <div className="flex flex-wrap items-baseline gap-4 mb-4">
              <h1 className="text-display-xl text-on-surface drop-shadow-[0_0_30px_rgba(255,181,160,0.15)] animate-slide-in">
                {!isLoading ? <AnimatedCounter value={data.revenue.totalForecast} /> : "..."}
              </h1>
              <span className={`text-label-mono font-bold px-3 py-2 rounded text-sm group transition-all duration-300 hover:scale-110 ${data.revenue.isPositive ? 'bg-secondary-container text-secondary' : 'bg-error-container text-error'}`}>
                {data.revenue.isPositive ? '+' : ''}{data.revenue.trendPercentage}%
              </span>
            </div>
            <p className="text-label-mono text-on-surface-variant uppercase tracking-[0.2em]">
              Tổng doanh thu dự kiến tháng này
            </p>
          </header>

          {/* Monthly Highlight Section - AUTO CAROUSEL */}
          <section className="mb-12 relative overflow-hidden rounded-2xl min-h-[360px] group shadow-2xl cursor-pointer">
            {BANNERS.map((banner, index) => (
              <Link 
                key={index}
                href={banner.href}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  index === currentBanner ? 'opacity-100 scale-100 rotate-0 pointer-events-auto' : 'opacity-0 scale-110 rotate-1 pointer-events-none'
                }`}
              >
                <img 
                  src={banner.image} 
                  alt={banner.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/40 to-transparent" />
                <div className="relative z-10 px-12 py-12 h-full flex flex-col justify-center max-w-2xl">
                  <span className="text-label-mono text-primary text-xs uppercase tracking-[0.4em] mb-6 block animate-shimmer italic">
                    Tiêu điểm tháng
                  </span>
                  <h2 className="text-display-md text-surface font-bold leading-tight mb-6 animate-float">
                    {banner.title}
                  </h2>
                  <p className="text-surface-variant text-body-md mb-10 max-w-lg leading-relaxed opacity-90">
                    {banner.description}
                  </p>
                  <div className="flex gap-4">
                    <div className="hairline border border-primary text-primary px-8 py-3 font-label-mono text-[10px] uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all rounded-sm font-bold">
                      TRUY CẬP NGAY
                    </div>
                    {/* Dots indicator */}
                    <div className="flex items-center gap-2 ml-4">
                      {BANNERS.map((_, i) => (
                        <div 
                          key={i} 
                          className={`h-1 rounded-full transition-all duration-500 ${i === currentBanner ? 'w-8 bg-primary' : 'w-2 bg-white/30'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </section>

          {/* Dynamic Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Doanh thu dự kiến", value: "1.238B", trend: "+12.5%", color: "text-primary" },
              { label: "Guest dự báo", value: "452", trend: "+5.2%", color: "text-secondary" },
              { label: "Độ chính xác AI", value: "94.2%", trend: "High", color: "text-primary" },
              { label: "Lợi nhuận gộp", value: "28.4%", trend: "Stable", color: "text-[#1a1412]" }
            ].map((stat, i) => (
              <div key={i} className="premium-game-card p-6 flex flex-col justify-between">
                <p className="text-label-mono text-[10px] uppercase text-[#5d4037] mb-4 font-bold">{stat.label}</p>
                <div>
                  <h3 className={`text-display-sm font-bold ${stat.color}`}>{stat.value}</h3>
                  <p className="text-[10px] text-[#8d6e63] font-mono mt-2">{stat.trend} VS THG TRƯỚC</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-12 gap-8 mb-12">
            {/* Recommendations */}
            <section id="ae-recommendations" className="col-span-12 lg:col-span-12 p-2">
              <h2 className="text-headline-md text-[26px] text-on-surface font-bold mb-10">
                Khuyến nghị tuần này từ AI
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: "Nhập thêm hạt robusta", desc: "Dự báo nhu cầu tăng đột biến", lift: "+18%", icon: "inventory_2", chip: "HÀNH ĐỘNG" },
                  { title: "Tăng nhân sự ca sáng", desc: "Giảm thời gian chờ xuống 2 phút", lift: "+12%", icon: "schedule", chip: "TỐI ƯU" },
                  { title: "Flash sale giờ trưa", desc: "Đẩy mạnh dòng cà phê ủ lạnh", lift: "+9%", icon: "campaign", chip: "TĂNG TRƯỞNG" },
                ].map((rec) => (
                  <div key={rec.title} className="premium-game-card flex flex-col justify-between p-8 group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 flex items-center justify-center text-primary bg-primary/10 rounded-full group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined">{rec.icon}</span>
                        </div>
                        <span className="text-label-mono text-[9px] px-2 py-1 bg-primary/20 text-primary rounded border border-primary/30 animate-shimmer italic">{rec.chip}</span>
                    </div>
                    <div>
                      <h4 className="text-headline-sm text-on-surface mb-2 font-bold">{rec.title}</h4>
                      <p className="text-body-sm text-on-surface-variant mb-6 leading-relaxed">{rec.desc}</p>
                    </div>
                    <div className="flex justify-between items-center border-t hairline pt-4 mt-auto">
                      <span className="text-label-mono text-secondary font-bold font-mono">{rec.lift} IMPACT</span>
                      <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Excel Data Table */}
          <section className="mt-12 mb-20 premium-game-card p-10">
            <div className="flex justify-between items-center mb-8 border-b-2 border-[#e6d9cd] pb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center border border-primary/30">
                  <span className="material-symbols-outlined text-primary">analytics</span>
                </div>
                <div>
                  <h2 className="text-headline-md text-[#1a1412] font-bold tracking-tight">Dữ liệu thị trường</h2>
                  <p className="text-body-sm text-[#5d4037] font-medium opacity-80">Danh sách các cơ sở được theo dõi và phân tích hiệu suất.</p>
                </div>
              </div>
              <button className="px-6 py-2 bg-[#1a1412] text-[#e6d9cd] text-label-mono text-[12px] font-bold rounded-sm border border-[#bfa48e] hover:bg-[#2c201d] transition-all shadow-sm">
                XUẤT BÁO CÁO
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#fdf8f4]/50">
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">ID</th>
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">Vị trí</th>
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">Khách/Ngày</th>
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">Giá TB</th>
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">Diện tích</th>
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">Nhân viên</th>
                    <th className="py-5 px-4 text-label-mono uppercase text-[#8d6e63] text-[11px] font-black tracking-widest border-b-2 border-[#e6d9cd]">Đối thủ</th>
                  </tr>
                </thead>
                <tbody>
                  {data.cafes.length > 0 ? (
                    data.cafes.map((cafe: any) => (
                      <tr key={cafe.id} className="border-b border-[#e6d9cd]/50 hover:bg-[#f5ebe0] transition-colors">
                        <td className="py-4 px-4 font-mono text-body-sm text-[#1a1412]">#{cafe.id}</td>
                        <td className="py-4 px-4 text-body-sm text-[#1a1412] font-medium">{cafe.location}</td>
                        <td className="py-4 px-4 text-number-display text-body-sm text-primary font-bold">{cafe.customersPerDay}</td>
                        <td className="py-4 px-4 text-body-sm text-[#1a1412]">{cafe.avgPrice?.toLocaleString()}đ</td>
                        <td className="py-4 px-4 text-body-sm text-[#1a1412]">{cafe.area}m²</td>
                        <td className="py-4 px-4 text-body-sm text-[#1a1412]">{cafe.staffCount}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold`} style={{ backgroundColor: cafe.competitors > 5 ? '#fee2e2' : '#f5ebe0', color: cafe.competitors > 5 ? '#b91c1c' : '#5d4037' }}>
                            {cafe.competitors} ĐIỂM
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-20 text-center text-[#8d6e63] italic">
                        {isLoading ? "Đang tải dữ liệu từ hệ thống..." : "Không tìm thấy dữ liệu khả dụng."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
          </div>
          <Footer />
        </main>
    </DashboardContainer>
  );
}
