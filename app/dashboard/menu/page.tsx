"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { exportToExcel, exportToPDF } from "@/lib/export-utils";

export default function MenuPerformancePage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/menu-performance")
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(console.error);
  }, []);

  return (
    <DashboardContainer>
        <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 pb-24">
            <header className="mb-12">
            <h1 className="text-display-md text-on-surface font-bold">Hiệu suất Thực đơn</h1>
            <p className="text-body-md text-on-surface-variant font-mono uppercase tracking-widest mt-2">
              Phân tích doanh số và biên lợi nhuận món
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-surface-container-low p-6 rounded-xl hairline hover-card">
              <p className="text-label-mono text-xs uppercase text-on-surface-variant">Lợi nhuận gộp TB</p>
              <h2 className="text-headline-lg text-primary font-bold">68%</h2>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl hairline hover-card">
              <p className="text-label-mono text-xs uppercase text-on-surface-variant">Món bán chạy nhất</p>
              <h2 className="text-headline-lg text-on-surface font-bold">Cafe Sữa</h2>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl hairline hover-card">
              <p className="text-label-mono text-xs uppercase text-on-surface-variant">Số lượng món</p>
              <h2 className="text-headline-lg text-on-surface font-bold">32</h2>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl hairline border-l-4 border-error hover-card">
              <p className="text-label-mono text-xs uppercase text-error">Món cần loại bỏ</p>
              <h2 className="text-headline-lg text-error font-bold">2</h2>
            </div>
          </div>

          <section className="bg-surface-container-lowest p-8 rounded-2xl hairline mb-20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-headline-sm text-on-surface">Chi tiết thực đơn</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => exportToExcel(items, "ThucDon_BrewCast")}
                  className="bg-surface-container-high text-on-surface text-[10px] px-4 py-2 font-bold uppercase tracking-widest rounded border hairline hover:bg-surface-container-highest transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[14px]">table_chart</span>
                  Excel
                </button>
                <button 
                  onClick={() => exportToPDF()}
                  className="bg-primary text-on-primary text-[10px] px-4 py-2 font-bold uppercase tracking-widest rounded shadow hover:brightness-110 transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                  PDF
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-outline-variant">
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Tên món</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Phân loại</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Đã bán (tháng)</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Biên LN</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant text-right">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors group">
                      <td className="py-4 text-on-surface font-bold">{item.name}</td>
                      <td className="py-4 text-on-surface-variant">{item.category}</td>
                      <td className="py-4 text-on-surface font-mono">{item.sales}</td>
                      <td className="py-4 text-secondary font-mono">{item.margin}</td>
                      <td className="py-4 text-right">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'Bán chạy' ? 'bg-secondary-container text-secondary' : 
                          item.status === 'Bán chậm' ? 'bg-error-container text-error' : 
                          'bg-surface-container-high text-on-surface-variant'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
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
