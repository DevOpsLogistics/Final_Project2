"use client";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { exportToExcel, exportToPDF, exportToCSV } from "@/lib/export-utils";

export default function ReportsPage() {
  const reports = [
    { title: "Báo cáo doanh thu tháng", date: "Tháng 04/2026", format: "PDF", type: "Financial" },
    { title: "Phân tích hiệu suất nhân sự", date: "Quý 1/2026", format: "Excel", type: "Operation" },
    { title: "Dự báo tăng trưởng thị trường", date: "Năm 2026", format: "PDF", type: "AI Strategy" },
    { title: "Kiểm kê kho hàng định kỳ", date: "Tuần 18", format: "Word", type: "Inventory" },
  ];

  return (
    <DashboardContainer>
        <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 pb-24">
            <header className="mb-12">
              <h1 className="text-display-md text-on-surface mb-2">Trung tâm Báo cáo (Reports)</h1>
              <p className="text-label-mono text-on-surface-variant uppercase tracking-widest">
                Lưu trữ và xuất tệp phân tích thông minh
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
               {[
                 { icon: "description", label: "Tài liệu PDF", count: "12" },
                 { icon: "table_chart", label: "Bảng tính Excel", count: "8" },
                 { icon: "analytics", label: "Phân tích AI", count: "5" },
                 { icon: "cloud_download", label: "Yêu cầu mới", count: "2" }
               ].map((item, i) => (
                  <div key={i} className="genshin-border p-6 rounded-sm flex items-center gap-4 hover:scale-105 transition-all">
                     <div className="genshin-border-inner"></div>
                     <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary relative z-10">
                        <span className="material-symbols-outlined">{item.icon}</span>
                     </div>
                     <div className="relative z-10">
                        <p className="text-[10px] text-on-surface-variant uppercase font-mono">{item.label}</p>
                        <h3 className="text-headline-sm font-bold text-on-surface">{item.count}</h3>
                     </div>
                  </div>
               ))}
            </div>

            <section className="genshin-border p-8 rounded-sm mb-12">
              <div className="genshin-border-inner"></div>
              <div className="flex justify-between items-center mb-8 relative z-10">
                  <h2 className="text-headline-sm">Danh sách Báo cáo khả dụng</h2>
                  <div className="flex gap-2">
                      <button 
                        onClick={() => alert("Chức năng Lọc theo ngày đang được đồng bộ dữ liệu...")}
                        className="px-4 py-2 bg-surface-container-high rounded-sm border border-[#b68d40]/40 text-xs font-bold uppercase hover:bg-primary/20 transition-all font-mono"
                      >
                        Lọc theo ngày
                      </button>
                      <button 
                        onClick={() => alert("Yêu cầu của bạn đã được gửi tới hệ thống AI. Báo cáo sẽ sẵn sàng sau 2 phút.")}
                        className="px-4 py-2 bg-primary text-on-primary rounded-sm text-xs font-bold uppercase shadow-[0_0_15px_rgba(182,141,64,0.4)] hover:brightness-110 transition-all font-mono"
                      >
                        Yêu cầu báo cáo mới
                      </button>
                  </div>
              </div>
              <div className="space-y-4 relative z-10">
                {reports.map((report, idx) => (
                  <div key={idx} className="flex items-center justify-between p-6 border border-[#b68d40]/20 rounded-lg hover:bg-surface-container-low transition-all group">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-primary-container text-[32px]">folder</span>
                      <div>
                        <h4 className="text-body-md font-bold text-on-surface group-hover:text-primary transition-colors">{report.title}</h4>
                        <div className="flex items-center gap-4 mt-1">
                           <span className="text-[10px] text-on-surface-variant uppercase">{report.date}</span>
                           <span className="text-[10px] px-2 py-0.5 bg-secondary-container text-secondary rounded">{report.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-label-mono text-[10px] text-on-surface-variant">{report.format}</span>
                      <button 
                        onClick={() => {
                          if (report.format === "Excel") {
                            exportToExcel(reports, report.title, report.type);
                          } else if (report.format === "PDF") {
                            exportToPDF(reports, report.title, report.type);
                          } else {
                            exportToCSV(reports, report.title, report.type);
                          }
                        }}
                        className="p-2 bg-surface-container-high rounded hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <Footer />
        </main>
    </DashboardContainer>
  );
}
