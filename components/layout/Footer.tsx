import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1b120f] border-t border-outline-variant py-8 px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <img 
              src="/image/logo2.png" 
              alt="BrewCast Logo" 
              className="h-8 w-auto mix-blend-multiply animate-brand-logo" 
            />
            <span className="font-headline text-lg font-bold tracking-tight text-primary animate-brand-text">
              BrewCast
            </span>
          </div>
          <p className="text-[11px] text-on-surface-variant leading-relaxed">
            Hệ thống AI dự báo doanh thu và quản trị tối ưu cho mô hình F&B chuyên nghiệp.
          </p>
        </div>
        
        <div>
          <h4 className="text-label-mono text-[10px] uppercase text-on-surface font-bold mb-4 tracking-widest">Sản phẩm</h4>
          <ul className="space-y-2 text-[11px] text-on-surface-variant">
            <li><Link href="/dashboard" className="hover:text-primary transition-colors">Dự báo doanh thu</Link></li>
            <li><Link href="/dashboard" className="hover:text-primary transition-colors">Quản lý nhân sự</Link></li>
            <li><Link href="/dashboard" className="hover:text-primary transition-colors">Tối ưu thực đơn</Link></li>
            <li><Link href="/dashboard" className="hover:text-primary transition-colors">Quản lý kho</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-label-mono text-[10px] uppercase text-on-surface font-bold mb-4 tracking-widest">Hỗ trợ</h4>
          <ul className="space-y-2 text-[11px] text-on-surface-variant">
            <li><Link href="#" className="hover:text-primary transition-colors">Trung tâm hỗ trợ</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Hướng dẫn sử dụng</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">API Documentation</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Trạng thái hệ thống</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-label-mono text-[10px] uppercase text-on-surface font-bold mb-4 tracking-widest">Liên hệ</h4>
          <ul className="space-y-2 text-[11px] text-on-surface-variant">
            <li>Email: support@brewcast.vn</li>
            <li>Hotline: 1900 1234</li>
            <li>Địa chỉ: Hà Nội, Việt Nam</li>
          </ul>
          <div className="flex gap-4 mt-8">
            <div className="w-8 h-8 bg-surface-container-high rounded-full flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">public</span>
            </div>
            <div className="w-8 h-8 bg-surface-container-high rounded-full flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">mail</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] uppercase font-mono tracking-tighter text-on-surface-variant opacity-60">
          © 2026 BrewCast AI solutions. All rights reserved.
        </p>
        <div className="flex gap-8 text-[10px] uppercase font-mono tracking-tighter text-on-surface-variant opacity-60">
          <Link href="#" className="hover:text-on-surface">Privacy Policy</Link>
          <Link href="#" className="hover:text-on-surface">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
