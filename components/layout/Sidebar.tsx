"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { signOut, useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useSidebar } from "@/lib/context/SidebarContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { isCollapsed, toggleSidebar } = useSidebar();

  const menuItems = [
    { name: "Tổng quan", href: "/dashboard", icon: "dashboard" },
    { name: "Phân tích doanh thu", href: "/dashboard/revenue", icon: "payments" },
    { name: "Nhân sự", href: "/dashboard/staffing", icon: "groups" },
    { name: "Kho hàng", href: "/dashboard/inventory", icon: "inventory_2" },
    { name: "Thực đơn", href: "/dashboard/menu", icon: "restaurant_menu" },
    { name: "Báo cáo", href: "/dashboard/reports", icon: "analytics" },
    { name: "Cài đặt", href: "/dashboard/settings", icon: "tune" },
  ];

  return (
    <aside className={clsx(
      "fixed left-0 top-0 h-full flex flex-col justify-between pt-0 pb-8 z-40 border-r border-outline-variant bg-[#140e0b] hidden md:flex transition-all duration-500 ease-in-out",
      isCollapsed ? "w-20" : "w-64"
    )}>
      <div>
        <div className={clsx(
          "flex border-b border-outline-variant transition-all duration-500",
          isCollapsed ? "flex-col items-center justify-center py-6 h-auto gap-4" : "flex-row items-center justify-between px-4 h-20"
        )}>
          <Link href="/dashboard/settings" className={clsx(
            "flex items-center hover:bg-surface-container-high transition-all group overflow-hidden rounded-lg",
            isCollapsed ? "p-0" : "p-2 gap-3"
          )}>
            <div className={clsx(
              "bg-primary-container text-on-primary-container flex items-center justify-center font-bold transition-all duration-500 shrink-0 overflow-hidden",
              isCollapsed ? "w-10 h-10 rounded-full shadow-lg" : "w-10 h-10 rounded-sm"
            )}>
              {session?.user?.image ? (
                <img src={session.user.image} alt="User Avatar" className="w-full h-full object-cover" />
              ) : (
                session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "U"
              )}
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden animate-slide-in max-w-[120px]">
                <div className="font-bold text-body-md text-[#e6d9cd] truncate group-hover:text-primary transition-colors">
                  {session?.user?.name || "Người dùng"}
                </div>
                <div className="text-label-mono text-[9px] uppercase text-on-surface-variant truncate">
                  {session?.user?.email || "Chưa gửi email"}
                </div>
              </div>
            )}
          </Link>
          <button 
            onClick={toggleSidebar}
            className={clsx(
              "hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant flex items-center justify-center shadow-sm",
              isCollapsed ? "w-10 h-10" : "w-8 h-8"
            )}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isCollapsed ? "menu_open" : "menu"}
            </span>
          </button>
        </div>

        <div className="space-y-1 mt-4">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex items-center transition-all duration-300",
                isCollapsed ? "px-6 py-4 justify-center" : "gap-4 px-4 py-3",
                pathname === item.href
                  ? "bg-surface-container-high text-primary font-bold border-r-4 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high"
              )}
              title={isCollapsed ? item.name : ""}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {!isCollapsed && (
                <span className="font-body-md text-body-md whitespace-nowrap animate-slide-in">{item.name}</span>
              )}
            </Link>
          ))}
        </div>
      </div>

      <div className={clsx("transition-all", isCollapsed ? "px-2" : "px-4")}>
        <Link 
          href="/simulator" 
          className={clsx(
            "genshin-button py-2 px-0 mb-8 flex items-center justify-center gap-2",
            isCollapsed ? "w-12 mx-auto genshin-button-collapsed" : "w-full"
          )}
        >
          <span className="material-symbols-outlined">add</span>
          {!isCollapsed && <span className="animate-slide-in">Dự báo mới</span>}
        </Link>
        <div className="space-y-1">
          <button 
            onClick={() => alert("Help Center đang được xây dựng bởi nhà lữ hành Paimon! Vui lòng quay lại sau.")}
            className={clsx("flex items-center text-on-surface-variant py-2 hover:text-primary transition-colors w-full", isCollapsed ? "justify-center" : "gap-4 px-4")}
          >
            <span className="material-symbols-outlined">help_outline</span>
            {!isCollapsed && <span className="font-label-mono text-label-mono animate-slide-in">Help Center</span>}
          </button>
          <button 
            onClick={() => signOut({ callbackUrl: '/login' })}
            className={clsx("w-full flex items-center text-on-surface-variant py-2 hover:text-error transition-colors", isCollapsed ? "justify-center" : "gap-4 px-4")}
          >
            <span className="material-symbols-outlined">logout</span>
            {!isCollapsed && <span className="font-label-mono text-label-mono animate-slide-in">Sign Out</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
