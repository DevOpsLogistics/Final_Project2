"use client";

import { useState, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { clsx } from "clsx";

export default function GenshinLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [isLoading, setIsLoading] = useState(true);
  const [percent, setPercent] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const startLoading = () => {
    setIsLoading(true);
    setIsExiting(false);
    setPercent(0);
    
    let currentPercent = 0;
    // Tăng tốc độ interval từ 100ms xuống 60ms
    const interval = setInterval(() => {
      // Tăng bước nhảy phần trăm
      currentPercent += (Math.random() * 25 + 5); 
      
      if (currentPercent >= 100) {
        currentPercent = 100;
        setPercent(100);
        clearInterval(interval);
        
        // Rút ngắn thời gian chờ trước khi biến mất
        setTimeout(() => {
          setIsExiting(true);
          // Rút ngắn thời gian fade out từ 600ms xuống 400ms
          setTimeout(() => setIsLoading(false), 400);
        }, 200);
      } else {
        setPercent(currentPercent);
      }
    }, 60);
  };

  useEffect(() => {
    startLoading();
  }, []);

  useEffect(() => {
    startLoading();
  }, [pathname, searchParams]);

  if (!isLoading && !isExiting) return null;

  return (
    <div 
      className={clsx(
        "fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-all duration-400 ease-in-out",
        "bg-[#0f0a08]",
        isExiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      )}
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <div className="relative flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 opacity-20 pointer-events-none">
          <svg className="w-full h-full animate-[spin_15s_linear_infinite]" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="none" stroke="#ce9f43" strokeWidth="0.5" strokeDasharray="4 2" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#ce9f43" strokeWidth="0.2" />
            <path d="M50 2 L50 10 M50 90 L50 98 M2 50 L10 50 M90 50 L98 50" stroke="#ce9f43" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="relative z-10 mb-6 animate-pulse-gentle">
          <img 
            src="/image/logo2.png" 
            alt="BrewCast" 
            className="h-12 w-auto drop-shadow-[0_0_15px_rgba(206,159,67,0.3)]"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 w-40">
          <div className="flex justify-between w-full text-[8px] font-mono uppercase tracking-[0.3em] text-[#ce9f43]/60 mb-0.5">
            <span>AI Ready</span>
            <span>{Math.floor(percent)}%</span>
          </div>
          
          <div className="w-full h-[1.5px] bg-[#ce9f43]/10 relative overflow-hidden rounded-full">
            <div 
              className="absolute top-0 left-0 h-full bg-[#ce9f43] transition-all duration-150 ease-out shadow-[0_0_8px_#ce9f43]"
              style={{ width: `${percent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-gentle {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 1; }
        }
        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
