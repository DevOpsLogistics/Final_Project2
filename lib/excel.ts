import * as xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';

export function getCafeData() {
  try {
    const filePath = path.join(process.cwd(), 'dulieu', 'Cafe.xlsx');
    
    if (!fs.existsSync(filePath)) {
      console.error('Excel file not found at:', filePath);
      return [];
    }

    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Map Vietnamese keys to English for easier frontend handling
    const rawData = xlsx.utils.sheet_to_json(worksheet);
    
    return rawData.map((item: any) => ({
      id: item['STT'],
      avgPrice: item['Giá trung bình 1 ly'],
      customersPerDay: item['Lượng khách/ ngày'],
      location: item['Vị trí như thế nào?'],
      hasSeating: item['Có chỗ ngồi không?'] === 'Có',
      hasDelivery: item['Có delivery không?'] === 'Có',
      staffCount: item['Số nhân viên'],
      allowLongStudy: item['Có cho phép sinh viên ngồi học lâu không?'] === 'Có',
      area: item['Diện tích quán (m2)'],
      competitors: item['Số đối thủ trong bán kính 500m']
    }));
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return [];
  }
}
