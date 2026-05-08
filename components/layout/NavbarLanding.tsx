"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

export default function NavbarLanding() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center w-full px-8 py-2 z-[100] bg-surface/80 backdrop-blur-md border-b border-outline-variant fixed top-0 left-0 transition-all duration-300">
      <Link href="/" className="flex items-center gap-2 group">
        <img 
          src="/image/logo2.png" 
          alt="BrewCast Logo" 
          className="h-10 md:h-12 w-auto mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
        />
        <span className="text-headline-sm md:text-headline-md font-headline text-primary group-hover:text-primary-container transition-colors duration-300">
          Coffee house
        </span>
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
        <button className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-high hover:scale-125 transition-all duration-300">
          notifications
        </button>
        <button className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-high hover:scale-125 transition-all duration-300">
          settings
        </button>
        <Link 
          href="/dashboard"
          className="bg-primary text-on-primary px-4 md:px-6 py-2 font-label-mono text-xs md:text-label-mono uppercase tracking-widest hover:bg-primary-container hover:scale-105 transition-all rounded-[6px]"
        >
          {pathname?.includes('/dashboard') ? 'Đã đăng nhập' : 'Vào Dashboard'}
        </Link>
      </div>
    </nav>
  );
}
