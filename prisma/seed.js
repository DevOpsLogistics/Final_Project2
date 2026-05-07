const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function main() {
  console.log('--- Đang cập nhật Database với mật khẩu mã hóa ---')

  // Xóa cũ
  await prisma.prediction.deleteMany({})
  await prisma.shop.deleteMany({})
  await prisma.user.deleteMany({})

  // Mã hóa mật khẩu
  const hashedPassword = await bcrypt.hash('admin123', 10)

  // Tạo User Admin
  const admin = await prisma.user.create({
    data: {
      name: 'Nguyễn Trung Kiên',
      email: 'admin@brewcast.vn',
      password: hashedPassword,
    },
  })

  // Tạo Shop
  const myShop = await prisma.shop.create({
    data: {
      name: 'Coffee House Hoàn Kiếm',
      tier: 'PREMIUM',
      address: '12 Lê Thái Tổ, Hoàn Kiếm, Hà Nội',
      userId: admin.id,
    },
  })

  // Tạo 100 bản ghi dữ liệu
  const locations = ['Quận 1', 'Quận 3', 'Hoàn Kiếm', 'Ba Đình', 'Thanh Xuân', 'Đống Đa', 'Cầu Giấy'];
  for (let i = 0; i < 100; i++) {
    const footTraffic = Math.floor(Math.random() * (1200 - 300) + 300);
    const conversionRate = parseFloat((Math.random() * (0.15 - 0.05) + 0.05).toFixed(2));
    const avgOrderValue = Math.floor(Math.random() * (85000 - 35000) + 35000);
    const marketingBudget = Math.floor(Math.random() * (20000000 - 2000000) + 2000000);

    const revenue = footTraffic * conversionRate * avgOrderValue * 30;
    const cogs = revenue * 0.35;
    const opEx = revenue * 0.40;
    const profit = revenue - cogs - opEx - (marketingBudget / 12);

    await prisma.prediction.create({
      data: {
        footTraffic,
        conversionRate,
        avgOrderValue,
        marketingBudget,
        predictedRevenue: revenue,
        predictedProfit: profit,
        cogs,
        operatingExp: opEx,
        profitMargin: (profit / revenue) * 100,
        insight: `Phân tích dữ liệu thực tế tại ${locations[Math.floor(Math.random() * locations.length)]}.`,
        shopId: myShop.id,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000)
      }
    })
  }

  console.log('--- Đã cập nhật xong 100 dữ liệu mẫu chuẩn bảo mật! ---')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
