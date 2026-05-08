"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const SHOPS = [
  { id: 1, name: "Hanoi Central Cafe", area: "Hoàn Kiếm" },
  { id: 2, name: "Saigon Riverside Brew", area: "Quận 1" },
  { id: 3, name: "Da Nang Beach Side", area: "Sơn Trà" },
];

import { useSidebar } from "@/lib/context/SidebarContext";

export default function Navbar() {
  const pathname = usePathname();
  const [selectedShop, setSelectedShop] = useState(SHOPS[0]);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const { isCollapsed } = useSidebar();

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
        {/* Shop Selector Dropdown */}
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
                    <span className="text-[10px] text-on-surface-variant uppercase">{shop.area}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-all">
            <span className="material-symbols-outlined text-on-surface-variant animate-bell">notifications</span>
          </button>
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-all">
            <span className="material-symbols-outlined text-on-surface-variant animate-gear">settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
