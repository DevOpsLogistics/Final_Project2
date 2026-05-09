const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const filePath = path.join(process.cwd(), 'dulieu', 'Cafe.xlsx');
if (!fs.existsSync(filePath)) {
    console.log('File not found');
    process.exit(1);
}

const workbook = xlsx.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const rawData = xlsx.utils.sheet_to_json(worksheet);

if (rawData.length > 0) {
    console.log(JSON.stringify(Object.keys(rawData[0]), null, 2));
} else {
    console.log('No data found');
}
