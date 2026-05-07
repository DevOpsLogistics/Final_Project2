"use client";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

export default function InventoryPage() {
  const stockItems = [
    { id: 1, name: "Cà phê Robusta (Rang đậm)", unit: "kg", stock: 120, minStock: 50, status: "Dồi dào" },
    { id: 2, name: "Cà phê Arabica (Cầu Đất)", unit: "kg", stock: 15, minStock: 30, status: "Sắp hết" },
    { id: 3, name: "Sữa tươi thanh trùng", unit: "L", stock: 45, minStock: 20, status: "Dồi dào" },
    { id: 4, name: "Sữa đặc có đường", unit: "lon", stock: 5, minStock: 10, status: "Cảnh báo" },
    { id: 5, name: "Đường tinh luyện", unit: "kg", stock: 25, minStock: 15, status: "Bình thường" },
  ];

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        <Navbar />
        <main className="flex-1 pt-32 px-8 overflow-y-auto">
          <header className="mb-12">
            <h1 className="text-display-md text-on-surface mb-2">Quản lý Kho (Inventory)</h1>
            <p className="text-label-mono text-on-surface-variant uppercase tracking-widest">
              Theo dõi nguyên liệu & vật tư thời gian thực
            </p>
          </header>

          <div className="grid grid-cols-12 gap-6 mb-12">
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 hairline rounded-xl">
              <h2 className="text-headline-sm mb-6">Trạng thái tồn kho</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-outline-variant text-[10px] text-on-surface-variant uppercase font-mono">
                      <th className="py-4">Nguyên liệu</th>
                      <th className="py-4 text-center">Tồn kho</th>
                      <th className="py-4 text-center">Định mức tối thiểu</th>
                      <th className="py-4 text-right">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stockItems.map((item) => (
                      <tr key={item.id} className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors">
                        <td className="py-4 font-bold text-on-surface">{item.name}</td>
                        <td className="py-4 text-center text-primary font-mono">{item.stock} {item.unit}</td>
                        <td className="py-4 text-center text-on-surface-variant">{item.minStock} {item.unit}</td>
                        <td className="py-4 text-right">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            item.status === "Sắp hết" ? "bg-error-container text-error" : 
                            item.status === "Cảnh báo" ? "bg-warning-container text-warning" : 
                            "bg-secondary-container text-secondary"
                          }`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl animate-float">
                <h3 className="text-primary font-bold mb-2 uppercase text-xs tracking-tighter">AI Gợi ý nhập hàng</h3>
                <p className="text-on-surface text-sm leading-relaxed">
                  Dựa trên dự báo doanh thu tuần tới, bạn nên nhập thêm **15kg Arabica** và **5 hộp Sữa đặc** trước ngày Thứ Năm.
                </p>
                <button className="mt-4 bg-primary text-on-primary text-[10px] px-4 py-2 font-bold uppercase tracking-widest rounded transition-all hover:brightness-110">
                  TẠO ĐƠN NHẬP FILE .XLSX
                </button>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl border hairline">
                <h3 className="text-on-surface font-bold mb-4 uppercase text-[10px] tracking-widest text-on-surface-variant">Lịch sử nhập kho</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-on-surface-variant">Hôm qua</span>
                        <span className="font-bold">+50kg Robusta</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-on-surface-variant">05/05/2026</span>
                        <span className="font-bold">+100L Sữa tươi</span>
                    </div>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
