"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { exportToExcel, exportToPDF } from "@/lib/export-utils";

export default function StaffingPage() {
  const [staff, setStaff] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    fetch("/api/staffing")
      .then(res => res.json())
      .then(data => setStaff(data))
      .catch(console.error);
  }, []);

  const totalPages = Math.ceil(staff.length / itemsPerPage) || 1;
  const currentStaff = staff.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <DashboardContainer>
        <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 pb-24">
            <header className="mb-12">
            <h1 className="text-display-md text-on-surface font-bold">Quản lý Nhân sự</h1>
            <p className="text-body-md text-on-surface-variant font-mono uppercase tracking-widest mt-2">
              Tối ưu hóa lịch trình và hiệu suất nhân viên
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { label: "Tổng nhân sự", value: staff.length.toString(), color: "text-primary" },
              { label: "Đang làm việc", value: Math.floor(staff.length / 3).toString(), color: "text-secondary" },
              { label: "Chi phí nhân sự / Doanh thu", value: "15%", color: "text-on-surface" }
            ].map((stat, i) => (
              <div key={i} className="genshin-border p-6 rounded-sm flex flex-col justify-between">
                <div className="genshin-border-inner"></div>
                <div className="relative z-10">
                  <p className="text-label-mono text-xs uppercase text-on-surface-variant mb-4">{stat.label}</p>
                  <h2 className={`text-display-sm ${stat.color} font-bold`}>{stat.value}</h2>
                </div>
              </div>
            ))}
          </div>

          <section className="genshin-border p-8 rounded-sm mb-20">
            <div className="genshin-border-inner"></div>
            <div className="flex justify-between items-center mb-10 relative z-10">
              <h3 className="text-headline-sm text-on-surface font-bold">Danh sách nhân viên</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => exportToExcel(staff, "NhanSu_BrewCast")}
                  className="bg-surface-container-high text-on-surface text-[10px] px-6 py-2.5 font-bold uppercase tracking-widest rounded-sm border border-[#b68d40]/40 hover:bg-primary/20 transition-all flex items-center gap-2 font-mono"
                >
                  <span className="material-symbols-outlined text-[16px]">table_chart</span>
                  Excel
                </button>
                <button 
                  onClick={() => exportToPDF(staff, "Báo cáo hiệu suất nhân sự", "Operation")}
                  className="bg-primary text-on-primary text-[10px] px-6 py-2.5 font-bold uppercase tracking-widest rounded-sm shadow-[0_0_15px_rgba(182,141,64,0.3)] hover:brightness-110 transition-all flex items-center gap-2 font-mono"
                >
                  <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                  PDF
                </button>
              </div>
            </div>
            <div className="overflow-x-auto relative z-10">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#b68d40]/30 bg-primary/5">
                    <th className="py-5 px-4 font-label-mono text-[10px] uppercase text-[#b68d40] tracking-widest">Nhân viên</th>
                    <th className="py-5 px-4 font-label-mono text-[10px] uppercase text-[#b68d40] tracking-widest">Vai trò</th>
                    <th className="py-5 px-4 font-label-mono text-[10px] uppercase text-[#b68d40] tracking-widest">Ca trực</th>
                    <th className="py-5 px-4 font-label-mono text-[10px] uppercase text-[#b68d40] tracking-widest text-right">Hiệu suất</th>
                  </tr>
                </thead>
                <tbody>
                  {currentStaff.map((s) => (
                    <tr key={s.id} className="border-b border-[#b68d40]/10 hover:bg-primary/5 transition-colors group">
                      <td className="py-5 px-4 text-on-surface font-bold">{s.name}</td>
                      <td className="py-5 px-4 text-on-surface-variant font-mono text-sm">{s.role}</td>
                      <td className="py-5 px-4 text-on-surface-variant font-mono text-sm">{s.shift}</td>
                      <td className="py-5 px-4 text-right">
                        <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/30">
                          {s.performance}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination UI */}
            {staff.length > itemsPerPage && (
              <div className="flex justify-between items-center mt-6 pt-6 border-t border-[#b68d40]/20 relative z-10">
                <span className="text-label-mono text-on-surface-variant text-[10px] uppercase">
                  Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, staff.length)} / {staff.length}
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
            )}
          </section>
          </div>
          <Footer />
        </main>
    </DashboardContainer>
  );
}
