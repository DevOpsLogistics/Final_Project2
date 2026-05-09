const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const filePath = path.join(process.cwd(), 'Cafe (1).xlsx');
console.log('File Path:', filePath);
console.log('Exists:', fs.existsSync(filePath));

if (fs.existsSync(filePath)) {
  const workbook = xlsx.readFile(filePath);
  console.log('Sheet Names:', workbook.SheetNames);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const rawData = xlsx.utils.sheet_to_json(worksheet);
  console.log('Row Count:', rawData.length);
  if (rawData.length > 0) {
    console.log('First Row Keys:', Object.keys(rawData[0]));
  }
}
