"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { exportToExcel, exportToPDF } from "@/lib/export-utils";
import AnimatedNumber from "@/components/shared/AnimatedNumber";

export default function RevenueAnalysisPage() {
  const [data, setData] = useState({
    revenue: {
      totalForecast: 1238051454,
      trendPercentage: 12.5,
      isPositive: true,
    }
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRevenueData = async () => {
      try {
        const dashRes = await fetch("/api/dashboard");
        const dashJson = await dashRes.json();
        setData(dashJson);
      } catch (error) {
        console.error("Revenue Fetch Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRevenueData();
  }, []);

  return (
    <DashboardContainer>
      <main className={`flex-1 pt-32 px-0 pb-0 overflow-y-auto transition-opacity duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'} flex flex-col`}>
        <div className="flex-1 px-8 pb-24">
          <header className="mb-12 flex justify-between items-end">
            <div>
              <h1 className="text-display-md text-on-surface font-bold uppercase tracking-tight">Phân tích doanh thu</h1>
              <p className="text-body-md text-on-surface-variant font-mono uppercase tracking-widest mt-2">
                Dự báo dòng tiền & Các chỉ số tài chính
              </p>
            </div>
            <div className="flex gap-3 relative z-20">
              <button
                onClick={() => exportToExcel([data.revenue], "DoanhThu_Forecast", "Financial")}
                className="bg-surface-container-high text-on-surface text-[10px] px-6 py-2.5 font-bold uppercase tracking-widest rounded-sm border border-[#b68d40]/40 hover:bg-primary/20 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">table_chart</span>
                Xuất Excel
              </button>
              <button
                onClick={() => exportToPDF([data.revenue], "Dự báo doanh thu tháng", "Financial")}
                className="bg-primary text-on-primary text-[10px] px-6 py-2.5 font-bold uppercase tracking-widest rounded-sm shadow-[0_0_15px_rgba(182,141,64,0.3)] hover:brightness-110 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                Xuất PDF
              </button>
            </div>
          </header>

          <div className="grid grid-cols-12 gap-8">
            {/* Revenue Forecast Chart */}
            <section className="col-span-12 lg:col-span-8 genshin-border p-10 flex flex-col justify-between min-h-[480px] rounded-sm">
              <div className="genshin-border-inner"></div>
              <div className="relative z-10 w-full">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h2 className="text-headline-md text-on-surface">Biểu đồ dự báo 30 ngày</h2>
                    <p className="text-body-sm text-on-surface-variant mt-2">
                      Phân tích biến động doanh thu dựa trên dữ liệu lịch sử và máy học.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex items-center gap-2 text-label-mono">
                      <span className="w-3 h-3 bg-primary"></span> Thực tế
                    </span>
                    <span className="flex items-center gap-2 text-label-mono">
                      <span className="w-3 h-3 bg-primary/30"></span> Dự báo
                    </span>
                  </div>
                </div>

                <div className="relative w-full h-[300px] mt-4">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 800 280">
                    <path
                      d="M0 200 L100 190 L200 210 L300 180 L400 150 L500 130 L600 110 L700 120 L800 90 L800 160 L700 180 L600 190 L500 210 L400 220 L300 250 L200 260 L100 250 L0 260 Z"
                      fill="rgba(182, 141, 64, 0.1)"
                    ></path>
                    <path
                      className="text-primary chart-path"
                      d="M0 230 Q 100 220, 200 235 T 400 185 T 600 150 T 800 125"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    ></path>
                    <line stroke="rgba(220, 193, 186, 0.2)" strokeDasharray="4" x1="0" x2="800" y1="280" y2="280"></line>
                    <line opacity="0.3" stroke="rgba(220, 193, 186, 0.2)" strokeDasharray="4" x1="0" x2="800" y1="210" y2="210"></line>
                    <line opacity="0.3" stroke="rgba(220, 193, 186, 0.2)" strokeDasharray="4" x1="0" x2="800" y1="140" y2="140"></line>
                    <line opacity="0.3" stroke="rgba(220, 193, 186, 0.2)" strokeDasharray="4" x1="0" x2="800" y1="70" y2="70"></line>

                    {/* Interactive data points */}
                    {[
                      { x: 0, y: 200, value: 45000000, date: "01/11" },
                      { x: 100, y: 190, value: 48000000, date: "04/11" },
                      { x: 200, y: 210, value: 42000000, date: "08/11" },
                      { x: 300, y: 180, value: 51000000, date: "12/11" },
                      { x: 400, y: 150, value: 60000000, date: "15/11" },
                      { x: 500, y: 130, value: 66000000, date: "19/11" },
                      { x: 600, y: 110, value: 72000000, date: "23/11" },
                      { x: 700, y: 120, value: 69000000, date: "26/11" },
                      { x: 800, y: 90, value: 78000000, date: "30/11" },
                    ].map((point, i) => (
                      <g key={i} className="group">
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r="6"
                          fill="#1e1e1e"
                          stroke="#b68d40"
                          strokeWidth="2"
                          className="cursor-pointer transition-all duration-200 group-hover:r-8 group-hover:fill-[#b68d40]"
                        />
                        {/* Tooltip inside SVG */}
                        <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                          <rect
                            x={point.x - 60 > 0 ? (point.x + 60 < 800 ? point.x - 50 : point.x - 110) : point.x + 10}
                            y={point.y - 60}
                            width="100"
                            height="45"
                            rx="4"
                            fill="#1a1a1a"
                            stroke="#b68d40"
                            strokeWidth="1"
                          />
                          <text
                            x={point.x - 60 > 0 ? (point.x + 60 < 800 ? point.x : point.x - 60) : point.x + 60}
                            y={point.y - 40}
                            fill="#ffffff"
                            fontSize="12"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            {(point.value / 1000000).toFixed(1)}M đ
                          </text>
                          <text
                            x={point.x - 60 > 0 ? (point.x + 60 < 800 ? point.x : point.x - 60) : point.x + 60}
                            y={point.y - 25}
                            fill="#a1a1aa"
                            fontSize="10"
                            textAnchor="middle"
                          >
                            Ngày {point.date}
                          </text>
                        </g>
                      </g>
                    ))}
                  </svg>
                  <div className="absolute bottom-0 w-full flex justify-between text-label-mono text-[10px] text-on-surface-variant mt-2">
                    <span>01 THG 11</span>
                    <span>10 THG 11</span>
                    <span>20 THG 11</span>
                    <span>30 THG 11</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Impact Factors */}
            <section className="col-span-12 lg:col-span-4 genshin-border p-10 rounded-sm">
              <div className="genshin-border-inner"></div>
              <div className="relative z-10">
                <h2 className="text-headline-md text-[24px] text-on-surface mb-6">
                  Tác nhân chính
                </h2>
                <p className="text-body-sm text-on-surface-variant mb-6 font-mono uppercase tracking-widest text-[10px]">Các yếu tố biến động</p>
                <div className="space-y-10">
                  {[
                    { label: "Thời tiết (Mưa)", lift: "+24.5%", width: "85%", color: "bg-primary" },
                    { label: "Sự kiện khu vực", lift: "+12.2%", width: "42%", color: "bg-primary" },
                    { label: "Giá nhập khẩu", lift: "-5.8%", width: "15%", color: "bg-error", negative: true },
                    { label: "Ads Campaign", lift: "+8.1%", width: "28%", color: "bg-primary" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-label-mono uppercase text-[10px]">{item.label}</span>
                        <span className={`text-number-display text-body-sm font-bold ${item.negative ? 'text-error' : 'text-primary'}`}>
                          {item.lift}
                        </span>
                      </div>
                      <div className={`w-full h-1.5 bg-surface-variant/20 flex ${item.negative ? 'justify-end' : 'justify-start'}`}>
                        <div className={`${item.color} h-full`} style={{ width: item.width }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Benchmark */}
            <section className="col-span-12 lg:col-span-12 mb-20 genshin-border p-10 rounded-sm">
              <div className="genshin-border-inner"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-headline-md text-[24px] text-on-surface font-bold">Hiệu suất tài chính so với thị trường</h2>
                  <span className="px-3 py-1 bg-primary/20 text-primary text-label-mono text-[10px] tracking-tighter rounded border border-primary/30">
                    TOP 5% QUẬN
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="p-6 bg-surface-container-low/40 rounded-sm border border-[#b68d40]/20 flex flex-col justify-center items-center text-center hover:bg-primary/5 transition-all">
                    <span className="text-label-mono text-on-surface-variant uppercase text-xs mb-2">ROI Dự kiến</span>
                    <span className="text-display-sm text-primary font-bold">
                      <AnimatedNumber value={32.4} suffix="%" decimals={1} />
                    </span>
                  </div>
                  <div className="p-6 bg-surface-container-low/40 rounded-sm border border-[#b68d40]/20 flex flex-col justify-center items-center text-center hover:bg-primary/5 transition-all">
                    <span className="text-label-mono text-on-surface-variant uppercase text-xs mb-2">Giá trị TB/Đơn</span>
                    <span className="text-display-sm text-primary font-bold">
                      <AnimatedNumber value={58000} suffix="đ" />
                    </span>
                  </div>
                  <div className="p-6 bg-surface-container-low/40 rounded-sm border border-[#b68d40]/20 flex flex-col justify-center items-center text-center hover:bg-primary/5 transition-all">
                    <span className="text-label-mono text-on-surface-variant uppercase text-xs mb-2">Điểm hòa vốn</span>
                    <span className="text-display-sm text-secondary font-bold">Ngày 18</span>
                  </div>
                </div>

                <div className="mt-12">
                  <div className="w-full h-4 bg-surface-variant/20 rounded-full relative overflow-hidden">
                    <div className="absolute left-[72%] top-0 bottom-0 w-1 bg-on-surface z-10 shadow-[0_0_10px_rgba(255,255,255,0.3)]"></div>
                    <div className="h-full bg-primary" style={{ width: "72%" }}></div>
                  </div>
                  <div className="flex justify-between text-label-mono text-on-surface-variant uppercase mt-4 text-[10px] tracking-widest">
                    <span>Min Quận</span>
                    <span>Trung Bình Quận</span>
                    <span>Cơ sở của bạn (Top 72%)</span>
                    <span>Max Quận</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <Footer />
      </main>
    </DashboardContainer>
  );
}
