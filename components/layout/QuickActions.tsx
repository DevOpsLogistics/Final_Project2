"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";
import Link from "next/link";

export default function QuickActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setIsOpen(true);
      setTimeout(() => setIsOpen(false), 3500);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const actions = [
    { 
      icon: "chat", 
      label: "Hỗ trợ", 
      href: "https://m.me/khanh.quynh.10888938",
      isExternal: true 
    },
    { 
      icon: "verified", 
      label: "Kiểm tra dự báo", 
      href: "/simulator",
      isExternal: false 
    },
    { 
      icon: "forum", 
      label: "Cộng đồng", 
      href: "https://www.facebook.com/LienquanMobile",
      isExternal: true 
    },
    { 
      icon: "facebook", 
      label: "Facebook", 
      iconType: "brand",
      href: "https://www.facebook.com/khanh.quynh.10888938#",
      isExternal: true 
    },
    { 
      icon: "settings", 
      label: "Công cụ AI", 
      href: "/dashboard",
      isExternal: false 
    },
  ];

  return (
    <div 
      className={clsx(
        "fixed right-0 top-1/3 z-[100] transition-all duration-700 ease-out flex items-start",
        isVisible ? "translate-x-0" : "translate-x-full"
      )}
    >
      {/* Container chính */}
      <div 
        className={clsx(
          "bg-[#1a1412] shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-in-out relative flex flex-col pt-12 pb-4",
          isOpen ? "w-56 opacity-100 border-l border-[#ce9f43]/30" : "w-0 opacity-0"
        )}
      >
        {/* Mascot Paimon */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            "absolute -left-12 -top-12 w-24 h-24 hover:scale-110 transition-all duration-300 z-20",
            !isOpen && "left-0 top-0 translate-x-[-100%] translate-y-[20%]"
          )}
        >
          <img 
            src="https://s3-hcm-r2.s3cloud.vn/wibugame/migrate/wibugame/wibugame/images/avatars/PaimonPayment.png" 
            alt="Mascot"
            className="w-full h-full object-contain filter drop-shadow-2xl"
          />
        </button>

        {/* Danh sách hành động */}
        <div className="flex flex-col">
           {actions.map((action, idx) => {
             const content = (
               <>
                 {action.iconType === "brand" ? (
                    <i className={`fa-brands fa-${action.icon} text-[20px] text-[#ce9f43]/80 group-hover:text-[#ce9f43] transition-colors`} />
                 ) : (
                    <span className="material-symbols-outlined text-[24px] text-[#ce9f43]/80 group-hover:text-[#ce9f43] transition-all group-hover:scale-110">
                      {action.icon}
                    </span>
                 )}
                 <span className="text-body-md font-medium text-white/80 group-hover:text-white transition-colors whitespace-nowrap">
                   {action.label}
                 </span>
               </>
             );

             const className = "w-full flex items-center gap-5 px-8 py-4 hover:bg-white/5 transition-colors group";

             return action.isExternal ? (
               <a key={idx} href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
                 {content}
               </a>
             ) : (
               <Link key={idx} href={action.href} className={className}>
                 {content}
               </Link>
             );
           })}
        </div>

        {/* Họa tiết trang trí */}
        <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#ce9f43]/40 rotate-45" />
      </div>

      {/* Tag kéo nếu bị đóng */}
      {!isOpen && (
         <button 
            onClick={() => setIsOpen(true)}
            className="bg-[#1a1412] h-10 w-6 flex items-center justify-center rounded-l-md border-l border-y border-[#ce9f43]/30 hover:w-8 transition-all"
         >
            <span className="material-symbols-outlined text-[#ce9f43] text-[20px]">chevron_left</span>
         </button>
      )}
    </div>
  );
}
