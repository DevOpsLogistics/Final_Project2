"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useSidebar } from "@/lib/context/SidebarContext";

export default function Navbar() {
  const pathname = usePathname();
  const [selectedShop, setSelectedShop] = useState({ id: 1, name: "Hanoi Central Cafe", address: "Hoàn Kiếm" });
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const { isCollapsed } = useSidebar();
  
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const SHOPS = [
    { id: 1, name: "Hanoi Central Cafe", address: "Hoàn Kiếm" },
    { id: 2, name: "Saigon Riverside", address: "Quận 1" },
    { id: 3, name: "Da Nang Beachside", address: "Ngũ Hành Sơn" },
  ];

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const res = await fetch('/api/notifications');
        if (res.ok) {
          const data = await res.json();
          setNotifications(data.notifications || []);
        }
      } catch (e) {}
    };
    fetchNotifs();

    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/notifications/simulate', { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          if (data.notification) {
            setNotifications(prev => [data.notification, ...prev]);
            const audio = new Audio('/ting.mp3');
            audio.volume = 0.5;
            audio.play().catch(() => {});
          }
        }
      } catch (e) {}
    }, 120000);

    return () => clearInterval(interval);
  }, []);

  const markAllAsRead = async () => {
    await fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'markAsRead' })
    });
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Forecasts", href: "/simulator" },
    { name: "Inventory", href: "/dashboard/inventory" },
    { name: "Reports", href: "/dashboard/reports" },
  ];

  return (
    <header className={clsx(
      "flex justify-between items-center px-8 h-20 z-50 bg-[#140e0b] border-b border-outline-variant fixed top-0 left-0 transition-all duration-500 ease-in-out",
      isCollapsed ? "md:w-[calc(100%-5rem)] md:ml-20" : "md:w-[calc(100%-16rem)] md:ml-64",
      "w-full"
    )}>
      <div className="flex items-center gap-24">
        <Link href="/" className="flex items-center gap-4 group px-4">
          <img 
            src="/image/logo2.png" 
            alt="BrewCast Logo" 
            className="h-16 w-auto group-hover:scale-105 transition-all duration-500 animate-brand-logo shrink-0"
          />
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "font-label-mono text-label-mono transition-all duration-300",
                pathname === link.href
                  ? "text-primary border-b-2 border-primary pb-0.5"
                  : "text-on-surface-variant hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <button 
            onClick={() => setIsSelectorOpen(!isSelectorOpen)}
            className="flex items-center gap-2 px-3 py-1 border hairline rounded-lg hover:bg-surface-container-high transition-all active:scale-95"
          >
            <span className="font-label-mono text-[10px] text-on-surface-variant uppercase">Shop Selector</span>
            <span className="font-semibold text-primary text-sm ml-1">{selectedShop.name}</span>
            <span className={clsx("material-symbols-outlined text-[16px] ml-1 transition-transform", isSelectorOpen && "rotate-180")}>
              keyboard_arrow_down
            </span>
          </button>

          {isSelectorOpen && (
            <div className="absolute top-full mt-2 right-0 w-64 bg-surface-container-lowest border hairline rounded-xl shadow-2xl z-[60] overflow-hidden animate-float">
              <div className="p-4 border-b hairline bg-surface-container-low">
                <p className="text-label-mono text-[10px] text-on-surface-variant uppercase">Chọn chi nhánh</p>
              </div>
              <div className="py-2">
                {SHOPS.map((shop) => (
                  <button
                    key={shop.id}
                    onClick={() => {
                      setSelectedShop(shop);
                      setIsSelectorOpen(false);
                    }}
                    className={clsx(
                      "w-full text-left px-4 py-3 flex flex-col hover:bg-surface-container-high transition-colors",
                      selectedShop.id === shop.id && "bg-primary/5 border-r-4 border-primary"
                    )}
                  >
                    <span className="text-body-md font-bold text-on-surface">{shop.name}</span>
                    <span className="text-[10px] text-on-surface-variant uppercase">{shop.address}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 relative">
          <button 
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded-full text-on-surface-variant hover:text-primary transition-all relative group"
          >
            <span className="material-symbols-outlined max-w-fit flex items-center justify-center animate-bell">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full animate-pulse-glow" />
            )}
          </button>
          
          {isNotifOpen && (
            <div className="absolute top-12 right-0 w-80 bg-[#1a1412] border border-[#ce9f43]/30 rounded-xl shadow-2xl z-[60] overflow-hidden animate-float flex flex-col max-h-[400px]">
              <div className="p-4 border-b border-[#ce9f43]/10 flex justify-between items-center bg-[#1a1412]">
                <p className="text-label-mono text-[10px] text-on-surface-variant uppercase">Thông báo</p>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} className="text-[10px] text-primary hover:underline">
                    Đánh dấu đã đọc
                  </button>
                )}
              </div>
              <div className="overflow-y-auto flex-1 p-2 space-y-1">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-sm text-white/50">Không có thông báo mới</div>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className={clsx("p-3 rounded-lg text-sm transition-colors", n.isRead ? "opacity-40" : "bg-white/5 border-l-2 border-[#ce9f43]")}>
                      <p className="font-bold text-white text-xs">{n.title}</p>
                      <p className="text-white/70 mt-1 text-[11px] leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <Link href="/dashboard/settings" title="Hồ sơ & Cài đặt" className="p-2 rounded-full text-on-surface-variant hover:text-primary transition-all group">
            <span className="material-symbols-outlined max-w-fit flex items-center justify-center animate-bell">settings</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
