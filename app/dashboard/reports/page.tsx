"use client";

import { useState, useEffect } from "react";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { exportToExcel, exportToPDF, exportToCSV } from "@/lib/export-utils";

export default function ReportsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  const [reports, setReports] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterMonth, setFilterMonth] = useState("");
  const [filterYear, setFilterYear] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchReports();
  }, [filterMonth, filterYear]);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      let url = "/api/reports?";
      if (filterMonth) url += `month=${filterMonth}&`;
      if (filterYear) url += `year=${filterYear}`;
      
      const res = await fetch(url);
      const data = await res.json();
      if (data.reports) {
        setReports(data.reports);
      }
    } catch (error) {
      console.error("Lỗi lấy báo cáo:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestNewReport = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Báo cáo tuỳ chỉnh AI" })
      });
      const data = await res.json();
      if (data.success && data.report) {
        setReports(prev => [data.report, ...prev]);
        setCurrentPage(1);
      }
    } catch (error) {
      alert("Có lỗi xảy ra khi tạo báo cáo.");
    } finally {
      setIsGenerating(false);
    }
  };

  const totalPages = Math.ceil(reports.length / itemsPerPage) || 1;
  const currentReports = reports.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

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
                      <input 
                        type="month"
                        onChange={(e) => {
                          const val = e.target.value;
                          if(val) {
                            const [y, m] = val.split('-');
                            setFilterYear(y);
                            setFilterMonth(m);
                          } else {
                            setFilterYear("");
                            setFilterMonth("");
                          }
                          setCurrentPage(1);
                        }}
                        className="px-4 py-2 bg-surface-container-high rounded-sm border border-[#b68d40]/40 text-xs font-bold uppercase hover:bg-primary/20 transition-all font-mono text-on-surface focus:outline-none focus:border-primary cursor-pointer"
                        title="Lọc theo tháng"
                      />
                      <button 
                        onClick={handleRequestNewReport}
                        disabled={isGenerating}
                        className="px-4 py-2 bg-primary text-on-primary rounded-sm text-xs font-bold uppercase shadow-[0_0_15px_rgba(182,141,64,0.4)] hover:brightness-110 transition-all font-mono flex items-center gap-2 disabled:opacity-50 disabled:cursor-wait"
                      >
                        {isGenerating ? <span className="material-symbols-outlined animate-spin text-[16px]">sync</span> : null}
                        {isGenerating ? "ĐANG TẠO..." : "Yêu cầu báo cáo mới"}
                      </button>
                  </div>
              </div>
              <div className="space-y-4 relative z-10 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
                {currentReports.map((report, idx) => (
                  <div key={idx} className={`flex items-center justify-between p-6 border ${report.isNew ? 'border-primary bg-primary/5' : 'border-[#b68d40]/20'} rounded-lg hover:bg-surface-container-low transition-all group`}>
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-primary-container text-[32px]">folder</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-body-md font-bold text-on-surface group-hover:text-primary transition-colors">{report.title}</h4>
                          {report.isNew && <span className="text-[8px] bg-primary text-on-primary px-1.5 py-0.5 rounded font-bold uppercase animate-pulse">NEW</span>}
                        </div>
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
              
              {/* Pagination UI */}
              <div className="flex justify-between items-center mt-6 pt-6 border-t border-[#b68d40]/20 relative z-10">
                <span className="text-label-mono text-on-surface-variant text-[10px] uppercase">
                  Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, reports.length)} / {reports.length}
                </span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-surface-container border border-[#b68d40]/30 text-on-surface rounded-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/20 transition-all font-mono"
                  >
                    TRƯỚC
                  </button>
                  <div className="flex items-center px-4 bg-surface-container-high rounded-sm text-xs font-mono text-on-surface">
                    Trang {currentPage} / {totalPages}
                  </div>
                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-surface-container border border-[#b68d40]/30 text-on-surface rounded-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/20 transition-all font-mono"
                  >
                    SAU
                  </button>
                </div>
              </div>
            </section>
          </div>
          <Footer />
        </main>
    </DashboardContainer>
  );
}
