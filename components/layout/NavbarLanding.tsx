"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

export default function NavbarLanding() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center w-full px-8 py-2 z-[100] bg-[#140e0b]/95 backdrop-blur-xl shadow-xl border-b border-outline-variant fixed top-0 left-0 transition-all duration-300">
      <Link href="/" className="flex items-center gap-2 group">
        <img 
          src="/image/logo2.png" 
          alt="BrewCast Logo" 
          className="h-12 md:h-16 w-auto group-hover:scale-105 transition-all duration-500 animate-brand-logo"
        />

      </Link>
      <div className="hidden md:flex items-center gap-12">
        <Link
          className={clsx(
            "font-label-mono text-label-mono md:text-sm uppercase tracking-widest transition-all duration-300 hover:scale-110 hover:text-primary",
            pathname === "/" ? "text-primary border-b-2 border-primary pb-0.5" : "text-on-surface-variant"
          )}
          href="/"
        >
          Trang chủ
        </Link>
        <Link
          className={clsx(
            "font-label-mono text-label-mono md:text-sm uppercase tracking-widest transition-all duration-300 hover:scale-110 hover:text-primary",
            pathname === "/simulator" ? "text-primary border-b-2 border-primary pb-0.5" : "text-on-surface-variant"
          )}
          href="/simulator"
        >
          Dự báo
        </Link>
        <Link
          className="text-on-surface-variant font-label-mono text-label-mono md:text-sm uppercase tracking-widest hover:text-primary hover:scale-110 transition-all duration-300"
          href="#"
        >
          Tồn kho
        </Link>
        <Link
          className="text-on-surface-variant font-label-mono text-label-mono md:text-sm uppercase tracking-widest hover:text-primary hover:scale-110 transition-all duration-300"
          href="#"
        >
          Báo cáo
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <Link 
          href="/dashboard"
          className="material-symbols-outlined flex items-center justify-center text-on-surface-variant p-2 rounded-full hover:text-primary hover:scale-125 transition-all duration-300 animate-bell"
        >
          notifications
        </Link>
        <Link 
          href="/dashboard/settings"
          className="material-symbols-outlined flex items-center justify-center text-on-surface-variant p-2 rounded-full hover:text-primary hover:scale-125 transition-all duration-300 animate-gear"
        >
          settings
        </Link>
        <Link 
          href="/dashboard"
          className="genshin-button ml-2"
        >
          {pathname?.includes('/dashboard') ? 'Đã đăng nhập' : 'Vào Dashboard'}
        </Link>
      </div>
    </nav>
  );
}
