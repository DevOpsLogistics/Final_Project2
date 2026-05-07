"use client"

import { useActionState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { resetPassword } from "./actions"
import Link from "next/link"

function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token") || ""
  const email = searchParams.get("email") || ""

  const [state, dispatch, isPending] = useActionState(resetPassword, undefined)

  if (!token || !email) {
    return (
      <div className="text-center bg-surface p-8 rounded-xl shadow-lg border border-outline-variant max-w-sm w-full mx-4">
        <span className="material-symbols-outlined text-error text-5xl mb-4">error</span>
        <h2 className="text-headline-sm font-bold text-on-surface mb-2">Link không hợp lệ</h2>
        <p className="text-body-sm text-on-surface-variant mb-6">Đường link khôi phục của bạn bị thiếu thông tin hoặc sai định dạng.</p>
        <Link href="/forgot-password" className="inline-block bg-primary text-on-primary px-6 py-3 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-primary-container transition-colors">
          Thử Lại Lần Nữa
        </Link>
      </div>
    )
  }

  return (
    <div className="relative z-10 w-full max-w-md p-8 md:p-12 mx-4 bg-surface/80 backdrop-blur-xl border border-surface-variant rounded-2xl shadow-2xl">
      <div className="flex justify-center mb-6">
        <Link href="/">
          <img src="/image/logo.png" alt="BrewCast Logo" className="h-12 mix-blend-multiply" />
        </Link>
      </div>
      
      <div className="text-center mb-8">
        <h1 className="text-headline-md text-on-surface font-bold mb-2">Đặt lại mật khẩu</h1>
        <p className="text-body-sm text-on-surface-variant text-primary font-medium">{email}</p>
      </div>

      <form action={dispatch} className="space-y-4">
        <input type="hidden" name="token" value={token} />
        <input type="hidden" name="email" value={email} />

        <div className="space-y-2">
          <label className="text-label-mono text-xs uppercase tracking-widest text-on-surface-variant font-bold block" htmlFor="newPassword">
            Mật khẩu mới
          </label>
          <input
            className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary text-on-surface rounded-md px-4 py-3 placeholder:text-on-surface-variant/50 transition-colors"
            id="newPassword"
            type="password"
            name="newPassword"
            placeholder="Ít nhất 6 ký tự"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-label-mono text-xs uppercase tracking-widest text-on-surface-variant font-bold block" htmlFor="confirmPassword">
            Xác nhận Mật khẩu mới
          </label>
          <input
            className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary text-on-surface rounded-md px-4 py-3 placeholder:text-on-surface-variant/50 transition-colors"
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="pt-4">
          <button
            className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-mono text-sm uppercase tracking-widest py-4 rounded-md transition-all flex justify-center items-center gap-2 group"
            disabled={isPending}
          >
            {isPending ? 'Đang xử lý...' : 'Đổi Mật Khẩu'}
            {!isPending && <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">lock_reset</span>}
          </button>
        </div>

        {state?.error && (
          <div className="p-3 bg-error-container/50 border border-error/20 rounded-md text-error text-body-sm text-center font-medium">
            {state.error}
          </div>
        )}
      </form>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-surface-container-lowest py-10">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000" 
          alt="Coffee Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <Suspense fallback={
        <div className="relative z-10 p-8 rounded-xl bg-surface/80 backdrop-blur-md shadow-lg border border-surface-variant text-primary font-bold">
          Đang tải dữ liệu chứng thực...
        </div>
      }>
        <ResetPasswordForm />
      </Suspense>
    </div>
  )
}
