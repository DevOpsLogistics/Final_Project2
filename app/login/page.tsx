"use client"

import { useActionState, Suspense } from "react"
import { authenticate, authenticateSocial } from "./actions"
import Link from "next/link"
import NavbarLanding from "@/components/layout/NavbarLanding"
import Footer from "@/components/layout/Footer"
import { useSearchParams } from "next/navigation"

function LoginContent() {
  const [errorMessage, dispatch, isPending] = useActionState(authenticate, undefined);
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered");
  const defaultEmail = searchParams.get("email") || "";

  return (
    <div className="relative z-10 w-full max-w-[400px] p-8 mx-4 genshin-border rounded-sm">
      <div className="genshin-border-inner"></div>
      <div className="relative z-10">
        <div className="flex justify-center mb-4">
          <Link href="/">
            <img src="/image/logo2.png" alt="BrewCast Logo" className="h-10 animate-brand-logo" />
          </Link>
        </div>
        
        <div className="text-center mb-6">
          <h1 className="text-headline-md text-on-surface font-bold mb-1 uppercase tracking-tight">Đăng nhập</h1>
          <p className="text-body-sm text-on-surface-variant font-mono uppercase tracking-widest text-[9px]">Hệ thống AI BrewCast</p>
        </div>

        {registered && (
          <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg animate-fade-in text-center">
            <p className="text-primary font-bold text-sm">🎉 Chúc mừng!</p>
            <p className="text-on-surface text-[12px] mt-1">Tài khoản của bạn đã được tạo thành công vào MongoDB. Hãy đăng nhập ngay.</p>
          </div>
        )}

        <form action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <label className="text-label-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block" htmlFor="email">
              Tài khoản Email
            </label>
            <input
              className="w-full bg-surface-container-low/50 border border-[#b68d40]/30 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface rounded-sm px-4 py-3 placeholder:text-on-surface-variant/30 transition-colors font-mono text-sm"
              id="email"
              type="email"
              name="email"
              defaultValue={defaultEmail}
              placeholder="admin@brewcast.vn"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-label-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block" htmlFor="password">
                Mật khẩu
              </label>
              <Link href="/forgot-password">
               <span className="text-label-mono text-[9px] text-primary hover:text-primary-container uppercase tracking-wider transition-colors font-bold cursor-pointer">
                 Quên mật khẩu?
               </span>
              </Link>
            </div>
            <input
              className="w-full bg-surface-container-low/50 border border-[#b68d40]/30 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface rounded-sm px-4 py-3 placeholder:text-on-surface-variant/30 transition-colors font-mono text-sm"
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="flex items-center gap-2 py-1">
            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-[#b68d40]/30 text-primary focus:ring-primary bg-surface-container" />
            <label htmlFor="remember" className="text-[11px] text-on-surface-variant cursor-pointer select-none">Ghi nhớ đăng nhập</label>
          </div>

          <div className="pt-2">
            <button
              className="w-full genshin-button"
              disabled={isPending}
            >
              {isPending ? 'Đang xác thực...' : 'Truy cập hệ thống'}
            </button>
          </div>

          {errorMessage && (
            <div className="p-3 bg-error-container/50 border border-error/20 rounded-md text-error text-body-sm text-center font-medium animate-pulse">
              {errorMessage}
            </div>
          )}
        </form>
        
        <div className="mt-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant"></div>
            </div>
            <div className="relative flex justify-center text-label-mono text-[9px] uppercase">
              <span className="bg-surface px-4 text-on-surface-variant">Hoặc</span>
            </div>
          </div>
          
          <div className="mt-3 grid grid-cols-2 gap-3">
            <form action={authenticateSocial.bind(null, "google")}>
              <button className="w-full bg-surface-container hover:bg-surface-container-high border border-outline-variant text-on-surface py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors font-medium text-body-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.67 15.63 16.86 16.79 15.69 17.57V20.34H19.26C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4"/>
                  <path d="M12 23C14.97 23 17.46 22.02 19.26 20.34L15.69 17.57C14.71 18.23 13.46 18.63 12 18.63C9.17 18.63 6.76 16.72 5.88 14.16H2.2V17.02C4.01 20.61 7.69 23 12 23Z" fill="#34A853"/>
                  <path d="M5.88 14.16C5.65 13.48 5.51 12.76 5.51 12C5.51 11.24 5.65 10.52 5.88 9.84V6.98H2.2C1.44 8.49 1 10.19 1 12C1 13.81 1.44 15.51 2.2 17.02L5.88 14.16Z" fill="#FBBC05"/>
                  <path d="M12 5.38C13.62 5.38 15.07 5.94 16.22 7.02L19.34 3.9C17.45 2.14 14.96 1 12 1C7.69 1 4.01 3.39 2.2 6.98L5.88 9.84C6.76 7.28 9.17 5.38 12 5.38Z" fill="#EA4335"/>
                </svg>
                Google
              </button>
            </form>
            
            <form action={authenticateSocial.bind(null, "facebook")}>
              <button className="w-full bg-[#1877F2] hover:bg-[#166FE5] text-white py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors font-medium text-body-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0C5.373 0 0 5.405 0 12.073C0 18.101 4.388 23.094 10.125 24V15.563H7.078V12.073H10.125V9.412C10.125 6.388 11.917 4.717 14.658 4.717C15.97 4.717 17.344 4.953 17.344 4.953V7.935H15.831C14.34 7.935 13.875 8.868 13.875 9.828V12.073H17.203L16.671 15.563H13.875V24C19.612 23.094 24 18.101 24 12.073Z" fill="white"/>
                </svg>
                Facebook
              </button>
            </form>
          </div>
        </div>
          
        <div className="mt-4 text-center">
          <p className="text-[13px] text-on-surface-variant font-mono uppercase tracking-widest text-[9px]">
            Chưa có tài khoản?{" "}
            <Link href="/register" className="font-bold text-primary hover:text-primary-container transition-colors tracking-widest underline decoration-dashed underline-offset-4">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden bg-surface-container-lowest">
      <NavbarLanding />
      
      <div className="flex-grow flex items-center justify-center relative pt-40 pb-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000" 
          alt="Coffee Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <Suspense fallback={<div className="genshin-border p-8"><div className="animate-pulse">Loading...</div></div>}>
        <LoginContent />
      </Suspense>
      </div>
      
      <Footer />
    </div>
  )
}
