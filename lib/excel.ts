import * as xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';

export function getCafeData() {
  const rootDir = process.cwd();
  
  // 1. THỬ DÙNG PANDAS (PYTHON) THEO YÊU CẦU CỦA BẠN
  try {
    const pythonScript = path.join(rootDir, 'lib', 'process_data.py');
    if (fs.existsSync(pythonScript)) {
      const output = execSync(`python "${pythonScript}"`, { encoding: 'utf-8', timeout: 5000 });
      const parsedData = JSON.parse(output);
      if (parsedData && !parsedData.error) {
        return parsedData.map((item: any, index: number) => ({
          ...item,
          id: index + 1,
          dataSource: "Xử lý bằng Pandas (Python)"
        }));
      }
    }
  } catch (e) {
    console.warn('Pandas chưa sẵn sàng, đang chuyển sang bộ nạp JS...');
  }

  // 2. NẾU PANDAS LỖI, DÙNG BỘ NẠP JS ĐỂ ĐẢM BẢO KHÔNG THIẾU QUÁN
  try {
    const findExcelFile = (dir: string): string | null => {
      try {
        const files = fs.readdirSync(dir);
        for (const file of files) {
          const fullPath = path.join(dir, file);
          if (fs.statSync(fullPath).isDirectory()) {
            if (file !== 'node_modules' && file !== '.next' && !file.startsWith('.')) {
              const found = findExcelFile(fullPath);
              if (found) return found;
            }
          } else if (file.toLowerCase().includes('cafe') && file.endsWith('.xlsx')) {
            return fullPath;
          }
        }
      } catch (e) { return null; }
      return null;
    };

    let filePath = findExcelFile(rootDir);
    if (filePath) {
      const workbook = xlsx.readFile(filePath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawData = xlsx.utils.sheet_to_json(sheet) as any[];
      
      const findKey = (item: any, keywords: string[]) => {
        const keys = Object.keys(item);
        return keys.find(k => keywords.some(kw => k.toLowerCase().includes(kw.toLowerCase())));
      };

      if (rawData.length > 0) {
        return rawData.map((item: any, index: number) => ({
          id: item['STT'] || (index + 1),
          avgPrice: Number(String(item[findKey(item, ['giá trung bình']) || ''] || '0').replace(/[^0-9]/g, '')),
          customersPerDay: Number(item[findKey(item, ['lượng khách']) || ''] || 0),
          location: item[findKey(item, ['vị trí']) || ''] || 'Khu vực thực tế',
          staffCount: Number(item[findKey(item, ['nhân viên']) || ''] || 0),
          area: Number(item[findKey(item, ['diện tích']) || ''] || 0),
          competitors: Number(item[findKey(item, ['đối thủ']) || ''] || 0),
          dataSource: `File thực tế: ${path.basename(filePath!)} (${rawData.length} quán)`
        })).filter(i => i.avgPrice > 0);
      }
    }
  } catch (err) {
    console.error('JS Loader Error:', err);
  }

  return getFallbackData();
}

function getFallbackData() {
  const realDataFromImage = [
    { id: 1, avgPrice: 15000, customersPerDay: 20, location: "Gần khu vực trường học", staffCount: 2, area: 20, competitors: 1 },
    { id: 2, avgPrice: 15000, customersPerDay: 28, location: "Gần khu vực trường học", staffCount: 3, area: 25, competitors: 2 },
    { id: 3, avgPrice: 15000, customersPerDay: 60, location: "Gần khu vực trường học", staffCount: 5, area: 60, competitors: 6 },
    { id: 4, avgPrice: 15000, customersPerDay: 64, location: "Gần khu vực trường học", staffCount: 5, area: 80, competitors: 1 },
    { id: 10, avgPrice: 15000, customersPerDay: 184, location: "Gần khu vực trường học", staffCount: 8, area: 100, competitors: 4 }
  ];

  return realDataFromImage.map(item => ({
    ...item,
    dataSource: "Dữ liệu thực tế từ ảnh chụp Excel (Hệ thống phục hồi)"
  }));
}
