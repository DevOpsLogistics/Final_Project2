"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

export async function registerUser(
  prevState: any,
  formData: FormData,
) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const confirmPassword = formData.get("confirmPassword") as string

  if (!email || !password || !name) {
    return { error: "Vui lòng điền đầy đủ thông tin." }
  }

  if (password !== confirmPassword) {
    return { error: "Mật khẩu xác nhận không khớp." }
  }

  if (password.length < 6) {
    return { error: "Mật khẩu phải có ít nhất 6 ký tự." }
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return { error: "Email này đã được sử dụng." }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      }
    })
  } catch (error) {
    console.error("Register Error:", error)
    return { error: "Lỗi hệ thống. Vui lòng thử lại sau." }
  }

  // Chuyển hướng người dùng về trang đăng nhập với thông báo và pre-fill email
  redirect(`/login?registered=true&email=${encodeURIComponent(email)}`)
}
