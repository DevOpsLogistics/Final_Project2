"use server"

import { signIn } from "@/auth"
import { AuthError } from "next-auth"

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn("credentials", formData)
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Tài khoản hoặc mật khẩu không chính xác."
        default:
          return "Lỗi đăng nhập hệ thống."
      }
    }
    // Lỗi Redirect do NextAuth sinh ra khi thành công cũng bị ném vào catch
    throw error
  }
}

export async function authenticateSocial(provider: string) {
  await signIn(provider, { redirectTo: "/dashboard" })
}
