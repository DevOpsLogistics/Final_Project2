"use client";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { exportToExcel, exportToPDF } from "@/lib/export-utils";

export default function InventoryPage() {
  const stockItems = [
    { id: 1, name: "Cà phê Robusta (Rang đậm)", unit: "kg", stock: 120, minStock: 50, status: "Dồi dào" },
    { id: 2, name: "Cà phê Arabica (Cầu Đất)", unit: "kg", stock: 15, minStock: 30, status: "Sắp hết" },
    { id: 3, name: "Sữa tươi thanh trùng", unit: "L", stock: 45, minStock: 20, status: "Dồi dào" },
    { id: 4, name: "Sữa đặc có đường", unit: "lon", stock: 5, minStock: 10, status: "Cảnh báo" },
    { id: 5, name: "Đường tinh luyện", unit: "kg", stock: 25, minStock: 15, status: "Bình thường" },
    { id: 6, name: "Syrup Vanilla", unit: "chai", stock: 8, minStock: 5, status: "Bình thường" },
    { id: 7, name: "Syrup Caramel", unit: "chai", stock: 3, minStock: 5, status: "Cảnh báo" },
    { id: 8, name: "Trà Đen", unit: "kg", stock: 12, minStock: 10, status: "Bình thường" },
    { id: 9, name: "Trà Olong", unit: "kg", stock: 2, minStock: 5, status: "Sắp hết" },
    { id: 10, name: "Bột Matcha", unit: "kg", stock: 4, minStock: 3, status: "Bình thường" },
    { id: 11, name: "Ly nhựa 500ml", unit: "cái", stock: 2500, minStock: 1000, status: "Dồi dào" },
    { id: 12, name: "Ly giấy 350ml", unit: "cái", stock: 450, minStock: 500, status: "Cảnh báo" },
    { id: 13, name: "Ống hút giấy", unit: "hộp", stock: 15, minStock: 10, status: "Bình thường" },
    { id: 14, name: "Túi chữ T", unit: "kg", stock: 3, minStock: 5, status: "Cảnh báo" },
    { id: 15, name: "Khăn giấy khô", unit: "bịch", stock: 80, minStock: 30, status: "Dồi dào" },
  ];

  const handleCreateOrder = () => {
    const orderItems = [
      { "Mã Hàng": "NL02", "Tên Nguyên Liệu": "Cà phê Arabica (Cầu Đất)", "Số Lượng Cần Nhập": 15, "Đơn Vị": "kg" },
      { "Mã Hàng": "NL04", "Tên Nguyên Liệu": "Sữa đặc có đường", "Số Lượng Cần Nhập": 5, "Đơn Vị": "lon" },
      { "Mã Hàng": "NL07", "Tên Nguyên Liệu": "Syrup Caramel", "Số Lượng Cần Nhập": 2, "Đơn Vị": "chai" },
      { "Mã Hàng": "NL09", "Tên Nguyên Liệu": "Trà Olong", "Số Lượng Cần Nhập": 3, "Đơn Vị": "kg" },
    ];
    exportToExcel(orderItems, "DonNhapHang_BrewCast", "Order");
  };

  return (
    <DashboardContainer>
        <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 pb-24">
            <header className="mb-12">
              <h1 className="text-display-md text-on-surface mb-2">Quản lý Kho (Inventory)</h1>
              <p className="text-label-mono text-on-surface-variant uppercase tracking-widest">
                Theo dõi nguyên liệu & vật tư thời gian thực
              </p>
            </header>

            <div className="grid grid-cols-12 gap-6 mb-12">
              <div className="col-span-12 lg:col-span-8 genshin-border p-8 rounded-sm">
                <div className="genshin-border-inner"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-6">
                  <h2 className="text-headline-sm">Trạng thái tồn kho</h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => exportToExcel(stockItems, "TonKho_BrewCast")}
                      className="text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 border border-outline-variant hover:bg-surface-container-high transition-colors rounded-sm flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[14px]">table_chart</span>
                      Excel
                    </button>
                    <button 
                      onClick={() => exportToPDF(stockItems, "Báo cáo tồn kho chi tiết", "Inventory")}
                      className="text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 border border-outline-variant hover:bg-surface-container-high transition-colors rounded-sm flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                      PDF
                    </button>
                  </div>
                </div>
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
              </div>

              <div className="col-span-12 lg:col-span-4 space-y-6">
                <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl animate-float">
                  <h3 className="text-primary font-bold mb-2 uppercase text-xs tracking-tighter">AI Gợi ý nhập hàng</h3>
                  <p className="text-on-surface text-sm leading-relaxed">
                    Dựa trên dự báo doanh thu tuần tới, bạn nên nhập thêm **15kg Arabica** và **5 hộp Sữa đặc** trước ngày Thứ Năm.
                  </p>
                  <button 
                    onClick={handleCreateOrder}
                    className="mt-4 bg-primary text-on-primary text-[10px] px-4 py-2 font-bold uppercase tracking-widest rounded transition-all hover:brightness-110 flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[14px]">table_chart</span>
                    TẠO ĐƠN NHẬP FILE .XLSX
                  </button>
                </div>
                <div className="genshin-border p-6 rounded-sm">
                  <div className="genshin-border-inner"></div>
                  <div className="relative z-10">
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
            </div>
          </div>
          <Footer />
        </main>
    </DashboardContainer>
  );
}
