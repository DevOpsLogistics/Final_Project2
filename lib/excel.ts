import * as xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';

export interface CafeRecord {
  id: number;
  avgPrice: number;            // Giá trung bình 1 ly
  customersPerDay: number;     // Lượng khách/ngày
  location: string;            // Vị trí (gần trường/dân cư/VP)
  hasSeating: boolean;         // Có chỗ ngồi không?
  hasDelivery: boolean;        // Có delivery không?
  staffCount: number;          // Số nhân viên
  allowStudentStudy: boolean;  // Cho SV ngồi học lâu không?
  area: number;                // Diện tích quán (m2)
  competitors: number;         // Số đối thủ bán kính 500m
  dataSource?: string;
}

/**
 * Đọc dữ liệu khảo sát từ file Excel "Cafe (1).xlsx"
 * File gồm 301 bản ghi với 9 biến đầu vào theo yêu cầu đề bài Project 3
 */
export function getCafeData(): CafeRecord[] {
  const rootDir = process.cwd();
  console.log('[Excel] Looking for Cafe data, cwd:', rootDir);

  // Tìm file Excel — ưu tiên tên file chính xác trước
  try {
    // Danh sách tên file có thể có
    const knownFileNames = [
      'Cafe (1).xlsx',
      'Cafe.xlsx',
      'cafe (1).xlsx',
      'cafe.xlsx',
      'CAFE (1).xlsx',
      'CAFE.xlsx',
    ];

    let filePath: string | null = null;

    // 1. Tìm trực tiếp trong thư mục gốc
    for (const name of knownFileNames) {
      const candidate = path.join(rootDir, name);
      if (fs.existsSync(candidate)) {
        filePath = candidate;
        console.log('[Excel] Found file directly:', filePath);
        break;
      }
    }

    // 2. Tìm trong thư mục con (dulieu, data, etc.)
    if (!filePath) {
      const subDirs = ['dulieu', 'data', 'public', 'assets'];
      for (const sub of subDirs) {
        for (const name of knownFileNames) {
          const candidate = path.join(rootDir, sub, name);
          if (fs.existsSync(candidate)) {
            filePath = candidate;
            console.log('[Excel] Found file in subdir:', filePath);
            break;
          }
        }
        if (filePath) break;
      }
    }

    // 3. Fallback: tìm đệ quy
    if (!filePath) {
      const findExcelFile = (dir: string, depth: number = 0): string | null => {
        if (depth > 2) return null;
        try {
          const files = fs.readdirSync(dir);
          for (const file of files) {
            const fullPath = path.join(dir, file);
            try {
              if (fs.statSync(fullPath).isDirectory()) {
                if (file !== 'node_modules' && file !== '.next' && !file.startsWith('.')) {
                  const found = findExcelFile(fullPath, depth + 1);
                  if (found) return found;
                }
              } else if (file.toLowerCase().includes('cafe') && file.endsWith('.xlsx')) {
                return fullPath;
              }
            } catch (e) { continue; }
          }
        } catch (e) { return null; }
        return null;
      };
      filePath = findExcelFile(rootDir);
      if (filePath) console.log('[Excel] Found file via recursive search:', filePath);
    }

    if (!filePath) {
      // Log available xlsx files for debugging
      try {
        const allFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.xlsx'));
        console.log('[Excel] No cafe file found. Available .xlsx files in root:', allFiles);
      } catch (e) { /* ignore */ }
    }
    if (filePath) {
      const fileBuffer = fs.readFileSync(filePath);
      const workbook = xlsx.read(fileBuffer, { type: 'buffer' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawData = xlsx.utils.sheet_to_json(sheet) as any[];

      if (rawData.length > 0) {
        const result: CafeRecord[] = rawData.map((item: any, index: number) => {
          // Tìm key linh hoạt cho từng cột (phòng trường hợp header hơi khác)
          const findKey = (keywords: string[]) => {
            const keys = Object.keys(item);
            return keys.find(k => keywords.some(kw => k.toLowerCase().includes(kw.toLowerCase())));
          };

          const locationKey = findKey(['vị trí']) || '';
          const seatingKey = findKey(['chỗ ngồi']) || '';
          const deliveryKey = findKey(['delivery']) || '';
          const studentKey = findKey(['sinh viên', 'học lâu']) || '';

          return {
            id: item['STT'] || (index + 1),
            avgPrice: Number(String(item[findKey(['giá trung bình', 'giá']) || ''] || '0').replace(/[^0-9]/g, '')),
            customersPerDay: Number(item[findKey(['lượng khách', 'khách']) || ''] || 0),
            location: String(item[locationKey] || 'Không rõ'),
            hasSeating: String(item[seatingKey] || '').toLowerCase().includes('có'),
            hasDelivery: String(item[deliveryKey] || '').toLowerCase().includes('có'),
            staffCount: Number(item[findKey(['nhân viên']) || ''] || 0),
            allowStudentStudy: String(item[studentKey] || '').toLowerCase().includes('có'),
            area: Number(item[findKey(['diện tích']) || ''] || 0),
            competitors: Number(item[findKey(['đối thủ']) || ''] || 0),
            dataSource: `File: ${path.basename(filePath)} (${rawData.length} quán)`
          };
        }).filter(i => i.avgPrice > 0);

        return result;
      }
    }
  } catch (err) {
    console.error('Excel Loader Error:', err);
  }

  return getFallbackData();
}

/**
 * Dữ liệu dự phòng nếu file Excel không tìm thấy
 */
function getFallbackData(): CafeRecord[] {
  return [
    { id: 1, avgPrice: 15000, customersPerDay: 20, location: "Gần khu vực trường học", hasSeating: false, hasDelivery: true, staffCount: 2, allowStudentStudy: false, area: 20, competitors: 1 },
    { id: 2, avgPrice: 15000, customersPerDay: 28, location: "Gần khu vực trường học", hasSeating: true, hasDelivery: false, staffCount: 3, allowStudentStudy: false, area: 25, competitors: 2 },
    { id: 3, avgPrice: 15000, customersPerDay: 60, location: "Gần khu vực trường học", hasSeating: true, hasDelivery: true, staffCount: 5, allowStudentStudy: true, area: 60, competitors: 6 },
    { id: 4, avgPrice: 15000, customersPerDay: 64, location: "Gần khu vực trường học", hasSeating: true, hasDelivery: false, staffCount: 5, allowStudentStudy: true, area: 80, competitors: 1 },
    { id: 5, avgPrice: 15000, customersPerDay: 72, location: "Gần khu vực trường học", hasSeating: true, hasDelivery: true, staffCount: 4, allowStudentStudy: true, area: 70, competitors: 5 },
    { id: 6, avgPrice: 25000, customersPerDay: 100, location: "Gần khu dân cư", hasSeating: true, hasDelivery: true, staffCount: 4, allowStudentStudy: false, area: 50, competitors: 3 },
    { id: 7, avgPrice: 35000, customersPerDay: 150, location: "Gần khu vực văn phòng", hasSeating: true, hasDelivery: true, staffCount: 6, allowStudentStudy: false, area: 100, competitors: 8 },
    { id: 8, avgPrice: 50000, customersPerDay: 200, location: "Gần khu vực văn phòng", hasSeating: true, hasDelivery: true, staffCount: 7, allowStudentStudy: false, area: 150, competitors: 10 },
  ].map(item => ({
    ...item,
    dataSource: "Dữ liệu dự phòng (file Excel không tìm thấy)"
  }));
}
