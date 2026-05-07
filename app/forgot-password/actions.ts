"use server"

import { prisma } from "@/lib/prisma"
import crypto from "crypto"

export async function requestPasswordReset(
  prevState: any,
  formData: FormData,
) {
  const email = formData.get("email") as string

  if (!email) {
    return { error: "Vui lòng nhập email." }
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      // Để bảo mật, không báo lỗi nếu email không tồn tại.
      return { success: "Nếu email tồn tại, link khôi phục đã được tạo! (Xem Link ở dưới)" }
    }

    const token = crypto.randomBytes(32).toString("hex")
    
    // Lưu Token vào bảng VerificationToken
    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires: new Date(Date.now() + 1000 * 60 * 60 * 1), // 1 hour
      }
    })

    // GIẢ LẬP GỬI EMAIL: Ở ứng dụng Mẫu, in URL Khôi phục ra cho người test
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${token}&email=${encodeURIComponent(email)}`
    console.log("=== THÔNG BÁO TỪ HỆ THỐNG EMAIL ===")
    console.log(`Hãy nhấp vào đường link sau để đổi mật khẩu:`)
    console.log(resetUrl)
    console.log("=====================================")

    return { 
      success: "Yêu cầu thành công!", 
      devResetUrl: resetUrl // Chỉ dùng cho Developer/Test! Thực tế phải xóa dòng này đi.
    }
  } catch (error) {
    console.error("Forgot Password Error:", error)
    return { error: "Lỗi hệ thống. Vui lòng thử lại sau." }
  }
}
