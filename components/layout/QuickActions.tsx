"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";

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
    { icon: "chat", label: "Hỗ trợ" },
    { icon: "verified", label: "Kiểm tra dự báo" },
    { icon: "forum", label: "Cộng đồng" },
    { icon: "facebook", label: "Facebook", isBrand: true },
    { icon: "settings", label: "Công cụ AI" },
  ];

  return (
    <div 
      className={clsx(
        "fixed right-0 top-1/3 z-[100] transition-all duration-700 ease-out flex items-start",
        isVisible ? "translate-x-0" : "translate-x-full"
      )}
    >
      {/* Container chính vuông vắn, màu đậm, không trong suốt */}
      <div 
        className={clsx(
          "bg-[#1a1412] shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-in-out relative flex flex-col pt-12 pb-4",
          isOpen ? "w-56 opacity-100" : "w-0 opacity-0"
        )}
      >
        {/* Nút Paimon nằm ở góc trên bên trái của Panel */}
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

        {/* Nội dung danh sách trực tiếp, không bọc element phụ */}
        <div className="flex flex-col">
           {actions.map((action, idx) => (
             <button 
               key={idx} 
               className="w-full flex items-center gap-5 px-8 py-4 hover:bg-white/5 transition-colors group"
             >
               {action.isBrand ? (
                  <i className={`fa-brands fa-${action.icon} text-[20px] text-primary/80 group-hover:text-primary transition-colors`} />
               ) : (
                  <span className="material-symbols-outlined text-[24px] text-primary/80 group-hover:text-primary transition-all group-hover:scale-110">
                    {action.icon}
                  </span>
               )}
               <span className="text-body-md font-medium text-surface/90 group-hover:text-surface transition-colors whitespace-nowrap">
                 {action.label}
               </span>
             </button>
           ))}
        </div>

        {/* Trang trí góc Panel */}
        <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary/20 rotate-45" />
      </div>

      {/* Tag kéo nếu bị đóng */}
      {!isOpen && (
         <button 
            onClick={() => setIsOpen(true)}
            className="bg-[#1a1412] h-10 w-6 flex items-center justify-center rounded-l-md border-l border-y hairline hover:w-8 transition-all"
         >
            <span className="material-symbols-outlined text-primary text-[20px]">chevron_left</span>
         </button>
      )}
    </div>
  );
}
