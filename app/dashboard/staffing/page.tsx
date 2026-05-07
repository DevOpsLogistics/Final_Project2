"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

export default function StaffingPage() {
  const [staff, setStaff] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/staffing")
      .then(res => res.json())
      .then(data => setStaff(data))
      .catch(console.error);
  }, []);

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        <Navbar />
        <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 pb-24">
            <header className="mb-12">
            <h1 className="text-display-md text-on-surface font-bold">Quản lý Nhân sự</h1>
            <p className="text-body-md text-on-surface-variant font-mono uppercase tracking-widest mt-2">
              Tối ưu hóa lịch trình và hiệu suất nhân viên
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-surface-container-low p-6 rounded-xl hairline hover-card">
              <p className="text-label-mono text-xs uppercase text-on-surface-variant">Tổng nhân sự</p>
              <h2 className="text-display-sm text-primary font-bold">12</h2>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl hairline hover-card">
              <p className="text-label-mono text-xs uppercase text-on-surface-variant">Đang làm việc</p>
              <h2 className="text-display-sm text-secondary font-bold">4</h2>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl hairline hover-card">
              <p className="text-label-mono text-xs uppercase text-on-surface-variant">Chi phí nhân sự / Doanh thu</p>
              <h2 className="text-display-sm text-on-surface font-bold">15%</h2>
            </div>
          </div>

          <section className="bg-surface-container-lowest p-8 rounded-2xl hairline mb-20">
            <h3 className="text-headline-sm text-on-surface mb-6">Danh sách nhân viên</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-outline-variant">
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Nhân viên</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Vai trò</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant">Ca trực</th>
                    <th className="py-4 font-label-mono text-[10px] uppercase text-on-surface-variant text-right">Hiệu suất</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((s) => (
                    <tr key={s.id} className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors group">
                      <td className="py-4 text-on-surface font-bold">{s.name}</td>
                      <td className="py-4 text-on-surface-variant">{s.role}</td>
                      <td className="py-4 text-on-surface-variant">{s.shift}</td>
                      <td className="py-4 text-right">
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                          {s.performance}%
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
      </div>
    </div>
  );
}
