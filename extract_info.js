const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

try {
    const filePath = path.join(process.cwd(), 'Cafe (1).xlsx');
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);
    
    const result = {
        totalRows: data.length,
        headers: Object.keys(data[0]),
        fileName: path.basename(filePath)
    };
    
    // Xuất ra file log để mình có thể đọc được
    fs.writeFileSync('excel_structure.json', JSON.stringify(result, null, 2));
    console.log('Đã trích xuất cấu trúc file thành công!');
} catch (e) {
    console.error('Lỗi quét file:', e.message);
}
