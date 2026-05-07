"use client";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

export default function ReportsPage() {
  const reports = [
    { title: "Báo cáo doanh thu tháng", date: "Tháng 04/2026", format: "PDF", type: "Financial" },
    { title: "Phân tích hiệu suất nhân sự", date: "Quý 1/2026", format: "Excel", type: "Operation" },
    { title: "Dự báo tăng trưởng thị trường", date: "Năm 2026", format: "PDF", type: "AI Strategy" },
    { title: "Kiểm kê kho hàng định kỳ", date: "Tuần 18", format: "Word", type: "Inventory" },
  ];

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        <Navbar />
        <main className="flex-1 pt-32 px-8 overflow-y-auto">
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
                <div key={i} className="bg-surface-container-low p-6 rounded-xl hairline flex items-center gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">{item.icon}</span>
                   </div>
                   <div>
                      <p className="text-[10px] text-on-surface-variant uppercase font-mono">{item.label}</p>
                      <h3 className="text-headline-sm font-bold text-on-surface">{item.count}</h3>
                   </div>
                </div>
             ))}
          </div>

          <section className="bg-surface-container-lowest p-8 hairline rounded-xl mb-12">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-headline-sm">Danh sách Báo cáo khả dụng</h2>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-surface-container-high rounded border hairline text-xs font-bold uppercase">Lọc theo ngày</button>
                    <button className="px-4 py-2 bg-primary text-on-primary rounded text-xs font-bold uppercase">Yêu cầu báo cáo mới</button>
                </div>
            </div>
            <div className="space-y-4">
              {reports.map((report, idx) => (
                <div key={idx} className="flex items-center justify-between p-6 border hairline rounded-lg hover:bg-surface-container-low transition-all group">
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
                    <button className="p-2 bg-surface-container-high rounded hover:bg-primary hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[18px]">download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <Footer />
        </main>
      </div>
    </div>
  );
}
