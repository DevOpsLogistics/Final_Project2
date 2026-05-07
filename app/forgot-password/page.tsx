"use client"

import { useActionState } from "react"
import { requestPasswordReset } from "./actions"
import Link from "next/link"
import NavbarLanding from "@/components/layout/NavbarLanding"
import Footer from "@/components/layout/Footer"

export default function ForgotPasswordPage() {
  const [state, dispatch, isPending] = useActionState(requestPasswordReset, undefined)

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden bg-surface-container-lowest">
      <NavbarLanding />
      
      <div className="flex-grow flex items-center justify-center relative py-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000" 
          alt="Coffee Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[400px] p-6 md:p-8 mx-4 bg-surface/80 backdrop-blur-xl border border-surface-variant rounded-2xl shadow-2xl">
        <div className="flex justify-center mb-4">
          <Link href="/">
            <img src="/image/logo.png" alt="BrewCast Logo" className="h-12 mix-blend-multiply" />
          </Link>
        </div>
        
        <div className="text-center mb-5">
          <h1 className="text-headline-md text-on-surface font-bold mb-2">Khôi phục mật khẩu</h1>
          <p className="text-body-sm text-on-surface-variant">Nhập email của bạn để nhận link đặt lại mật khẩu</p>
        </div>

        <form action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <label className="text-label-mono text-xs uppercase tracking-widest text-on-surface-variant font-bold block" htmlFor="email">
              Tài khoản Email
            </label>
            <input
              className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary text-on-surface rounded-md px-4 py-3 placeholder:text-on-surface-variant/50 transition-colors"
              id="email"
              type="email"
              name="email"
              placeholder="admin@brewcast.vn"
              required
            />
          </div>

          <div className="pt-4">
            <button
              className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-mono text-sm uppercase tracking-widest py-3 rounded-md transition-all flex justify-center items-center gap-2 group"
              disabled={isPending}
            >
              {isPending ? 'Đang gửi yêu cầu...' : 'Gửi Yêu cầu'}
              {!isPending && <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">send</span>}
            </button>
          </div>

          {state?.error && (
            <div className="p-3 bg-error-container/50 border border-error/20 rounded-md text-error text-body-sm text-center font-medium">
              {state.error}
            </div>
          )}

          {state?.success && (
            <div className="p-4 bg-primary-container/20 border border-primary/20 rounded-md">
              <p className="text-primary text-body-sm text-center font-medium mb-3">
                {state.success}
              </p>
              {/* PHỤC VỤ CHO DEVELOPER TEST (KHÔNG DÙNG THỰC TẾ) */}
              {state.devResetUrl && (
                <div className="mt-2 text-center p-3 bg-surface-container-highest rounded border border-outline-variant">
                  <p className="text-xs text-on-surface font-bold mb-2 uppercase">Mô phỏng Email Box:</p>
                  <Link href={state.devResetUrl} className="text-primary text-xs break-all hover:underline font-medium">
                    {state.devResetUrl}
                  </Link>
                </div>
              )}
            </div>
          )}
        </form>

        <div className="mt-6 text-center pt-4 border-t border-outline-variant">
          <p className="text-body-sm text-on-surface-variant">
            Nhớ mật khẩu rồi?{" "}
            <Link href="/login" className="font-bold text-primary hover:text-primary-container transition-colors">
              Trở về Đăng nhập
            </Link>
          </p>
        </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}
