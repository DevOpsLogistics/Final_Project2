import * as XLSX from 'xlsx';

/**
 * Hàm tạo dữ liệu giả lập chi tiết cho các báo cáo demo
 */
const getMockDetailedData = (type: string) => {
  if (type === "Financial") {
    const data = [];
    for (let i = 1; i <= 31; i++) {
      const revenue = Math.floor(Math.random() * 10000000) + 10000000;
      const cost = Math.floor(revenue * 0.45);
      data.push({
        "Ngày": `${i < 10 ? '0' + i : i}/04/2026`,
        "Doanh thu (VNĐ)": revenue,
        "Chi phí (VNĐ)": cost,
        "Lợi nhuận (VNĐ)": revenue - cost,
        "Số lượng đơn": Math.floor(Math.random() * 100) + 50,
        "Ghi chú": revenue > 15000000 ? "Doanh thu cao" : "Bình thường"
      });
    }
    return data;
  }
  if (type === "Inventory") {
    const categories = ["Cà phê", "Sữa", "Đường", "Trà", "Dụng cụ"];
    return Array.from({ length: 40 }, (_, i) => ({
      "Mã": `SKU-${1000 + i}`,
      "Tên sản phẩm": `${categories[i % 5]} loại ${Math.floor(i/5) + 1}`,
      "Tồn kho": Math.floor(Math.random() * 200) + 10,
      "Đơn vị": i % 5 === 1 ? "Lít" : "Kg",
      "Giá nhập": (Math.floor(Math.random() * 20) + 10) * 10000,
      "Nhà cung cấp": "BrewCast Supplier Co."
    }));
  }
  if (type === "Operation") {
    return Array.from({ length: 15 }, (_, i) => ({
      "Nhân viên": `Nhân viên ${i + 1}`,
      "Mã NV": `NV${100 + i}`,
      "Ca": i % 3 === 0 ? "Sáng" : i % 3 === 1 ? "Chiều" : "Tối",
      "Giờ làm": 180 + Math.floor(Math.random() * 40),
      "Đánh giá": Math.floor(Math.random() * 20) + 80 + "/100",
      "Thưởng": (Math.floor(Math.random() * 5) + 1) * 100000
    }));
  }
  return [{ "Thông tin": "Báo cáo đang được xử lý", "Trạng thái": "Thành công" }];
};

/**
 * Xuất dữ liệu ra file Excel (.xlsx)
 * @param data Mảng các object dữ liệu
 * @param fileName Tên file (không cần đuôi)
 */
export const exportToExcel = (data: any[], fileName: string, type: string = "") => {
  try {
    let finalData = data;
    // Nếu chỉ có 1 row và là report metadata, lấy mock data chi tiết
    if (data.length === 1 && (data[0].type || data[0].format)) {
      finalData = getMockDetailedData(type || data[0].type);
    }

    const worksheet = XLSX.utils.json_to_sheet(finalData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    XLSX.writeFile(workbook, `${fileName}_${new Date().getTime()}.xlsx`);
  } catch (error) {
    console.error("Lỗi khi xuất file Excel:", error);
    alert("Có lỗi xảy ra khi xuất file Excel. Vui lòng thử lại.");
  }
};

/**
 * Xuất dữ liệu ra file CSV (Dùng cho cả Excel nếu cần nhanh)
 */
export const exportToCSV = (data: any[], fileName: string, type: string = "") => {
  try {
    let finalData = data;
    if (data.length === 1 && (data[0].type || data[0].format)) {
      finalData = getMockDetailedData(type || data[0].type);
    }
    
    if (finalData.length === 0) return;
    
    const headers = Object.keys(finalData[0]);
    const csvContent = [
      headers.join(','),
      ...finalData.map(row => headers.map(header => JSON.stringify(row[header])).join(','))
    ].join('\n');

    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `${fileName}_${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Lỗi khi xuất file CSV:", error);
  }
};

/**
 * Hỗ trợ in/xuất PDF bằng cách tạo một cửa sổ riêng sạch sẽ (không dính website)
 */
export const exportToPDF = (data: any[], title: string, type: string = "") => {
  try {
    let finalData = data;
    if (data.length === 1 && (data[0].type || data[0].format)) {
      finalData = getMockDetailedData(type || data[0].type);
    }

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Vui lòng cho phép trình duyệt mở pop-up để xuất PDF.");
      return;
    }

    const headers = Object.keys(finalData[0]);
    const rows = finalData.map(row => 
      `<tr>${headers.map(h => `<td style="padding: 10px; border: 1px solid #ddd;">${row[h]}</td>`).join('')}</tr>`
    ).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #333; }
            h1 { color: #b68d40; border-bottom: 2px solid #b68d40; padding-bottom: 10px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th { background: #f5f5f5; padding: 12px; border: 1px solid #ddd; text-align: left; }
            .header-info { margin-bottom: 30px; display: flex; justify-content: space-between; }
            .footer { margin-top: 50px; font-size: 10px; color: #999; text-align: center; border-top: 1px solid #eee; pt: 10px; }
          </style>
        </head>
        <body>
          <div class="header-info">
            <div>
              <h2 style="margin: 0; color: #b68d40;">BrewCast SaaS</h2>
              <p style="margin: 5px 0;">Hệ thống dự báo doanh thu thông minh</p>
            </div>
            <div style="text-align: right;">
              <p>Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}</p>
              <p>Mã báo cáo: #BC-${Math.floor(Math.random() * 100000)}</p>
            </div>
          </div>
          <h1>${title}</h1>
          <table>
            <thead>
              <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
          <div class="footer">
            <p>Báo cáo này được tạo tự động bởi AI BrewCast. Dữ liệu mang tính chất dự báo và phân tích nội bộ.</p>
          </div>
          <script>
            window.onload = function() { window.print(); window.close(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  } catch (error) {
    console.error("Lỗi khi xuất PDF:", error);
    window.print(); // Fallback
  }
};
