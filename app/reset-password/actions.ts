"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

export async function resetPassword(
  prevState: any,
  formData: FormData,
) {
  const token = formData.get("token") as string
  const email = formData.get("email") as string
  const newPassword = formData.get("newPassword") as string
  const confirmPassword = formData.get("confirmPassword") as string

  if (!token || !email) {
    return { error: "Yêu cầu không hợp lệ. Vui lòng gửi lại yêu cầu cấp mật khẩu mới." }
  }

  if (!newPassword || newPassword !== confirmPassword) {
    return { error: "Mật khẩu không khớp hoặc bị trống." }
  }

  if (newPassword.length < 6) {
    return { error: "Mật khẩu phải có ít nhất 6 ký tự." }
  }

  try {
    // 1. Kiểm tra Token còn hạn không
    const verificationToken = await prisma.verificationToken.findUnique({
      where: {
        identifier_token: {
          identifier: email,
          token: token,
        }
      }
    })

    if (!verificationToken) {
      return { error: "Đường link khôi phục không hợp lệ hoặc đã qua sử dụng." }
    }

    if (new Date() > new Date(verificationToken.expires)) {
      return { error: "Đường link đã hết hạn. Vui lòng gửi yêu cầu mới." }
    }

    // 2. Cập nhật mật khẩu mới
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword }
    })

    // 3. Xoá token đã dùng
    await prisma.verificationToken.delete({
      where: {
        identifier_token: {
          identifier: email,
          token: token,
        }
      }
    })

  } catch (error) {
    console.error("Reset Password Error:", error)
    return { error: "Lỗi hệ thống. Vui lòng thử lại sau." }
  }

  // Khôi phục thành công, đưa về trang đăng nhập
  redirect("/login?reset=success")
}
