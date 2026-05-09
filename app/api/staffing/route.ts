import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const lastNames = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý"];
  const middleNamesMale = ["Văn", "Hữu", "Công", "Minh", "Đức", "Quốc", "Đình", "Xuân", "Ngọc", "Gia", "Bảo", "Nhật", "Hải", "Tuấn", "Thanh"];
  const middleNamesFemale = ["Thị", "Ngọc", "Diễm", "Thu", "Phương", "Thảo", "Thanh", "Tú", "Mai", "Cẩm", "Bích", "Kim", "Trúc", "Hồng"];
  const firstNamesMale = ["Hùng", "Dũng", "Cường", "Nam", "Phong", "Long", "Tùng", "Phát", "Khoa", "Anh", "Tuấn", "Huy", "Hoàng", "Bảo", "Đạt", "Khang", "Thành", "Vinh", "Khánh", "Sơn"];
  const firstNamesFemale = ["Linh", "Nhi", "Trang", "Thủy", "Hương", "Lan", "Hà", "Anh", "Trâm", "Oanh", "My", "Ngân", "Yến", "Vy", "Trinh", "Mai", "Ly", "Tâm", "Dung"];
  
  const roles = ["Quản lý", "Pha chế", "Phục vụ", "Thu ngân", "Bảo vệ", "Tạp vụ"];
  const shifts = ["Sáng", "Chiều", "Tối", "Full-time", "Part-time linh hoạt"];

  const staff = [];
  
  for (let i = 1; i <= 200; i++) {
    const isMale = Math.random() > 0.5;
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const middleName = isMale ? middleNamesMale[Math.floor(Math.random() * middleNamesMale.length)] : middleNamesFemale[Math.floor(Math.random() * middleNamesFemale.length)];
    const firstName = isMale ? firstNamesMale[Math.floor(Math.random() * firstNamesMale.length)] : firstNamesFemale[Math.floor(Math.random() * firstNamesFemale.length)];
    
    // Đảm bảo Quản lý chiếm tỷ lệ ít hơn (khoảng 5-10%)
    let role;
    const roleRand = Math.random();
    if (roleRand < 0.05) role = "Quản lý";
    else if (roleRand < 0.35) role = "Pha chế";
    else if (roleRand < 0.7) role = "Phục vụ";
    else if (roleRand < 0.85) role = "Thu ngân";
    else if (roleRand < 0.95) role = "Bảo vệ";
    else role = "Tạp vụ";

    const shift = shifts[Math.floor(Math.random() * shifts.length)];
    
    // Performance ngẫu nhiên từ 70% đến 99%
    const performance = Math.floor(Math.random() * 30) + 70;

    staff.push({
      id: i,
      name: `${lastName} ${middleName} ${firstName}`,
      role,
      shift,
      performance
    });
  }

  return NextResponse.json(staff);
}
