"use client";

import { useState, useEffect } from "react";
import DashboardContainer from "@/components/layout/DashboardContainer";
import Footer from "@/components/layout/Footer";

export default function SimulatorPage() {
  const [inputs, setInputs] = useState({
    footfall: 1500,
    conversion: 20,
    averageBill: 45000,
    marketing: 10,
    staff: 5,
  });

  const [prediction, setPrediction] = useState({
    predictedRevenue: 445500000,
    predictedProfit: 232940000,
    cogs: 142560000,
    operatingExp: 70000000,
    profitMargin: 52.3,
    insight: "Dữ liệu AI đang đồng bộ...",
  });
  
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchPrediction = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            footTraffic: inputs.footfall,
            conversionRate: inputs.conversion,
            avgOrderValue: inputs.averageBill,
            marketingBudget: inputs.marketing,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setPrediction(data);
        }
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchPrediction();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [inputs]);

  const handleInputChange = (key: string, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <DashboardContainer>
      <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
        <div className="flex-1 px-8 pb-24">
          <header className="mb-12 relative">
            <h1 className="text-headline-lg text-[#ce9f43] font-bold uppercase tracking-tight">Prediction Lab</h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mt-4 font-mono uppercase text-xs tracking-widest opacity-70">
              Giả lập các kịch bản kinh doanh để tối ưu hóa chiến lược vận hành.
            </p>
            <div className="absolute top-0 right-0 opacity-20 pointer-events-none translate-x-1/4 -translate-y-1/4">
               <span className="material-symbols-outlined text-[120px] text-primary">auto_awesome</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Input Controls */}
            <section className="col-span-12 md:col-span-4 genshin-border p-10 h-fit rounded-sm">
              <div className="genshin-border-inner"></div>
              <h2 className="text-headline-md text-[20px] text-[#ce9f43] font-bold mb-8 uppercase tracking-widest flex items-center gap-3">
                <span className="w-2 h-6 bg-primary"></span>
                Biến số đầu vào
              </h2>

              <div className="space-y-8 relative z-10">
                {[
                  { id: "footfall", label: "Lượng khách vãng lai", min: 100, max: 5000, step: 100, unit: "khách/ngày" },
                  { id: "conversion", label: "Tỷ lệ chuyển đổi", min: 1, max: 100, step: 1, unit: "%" },
                  { id: "averageBill", label: "Giá trị đơn bình quân", min: 5000, max: 500000, step: 5000, unit: "đ", isCurrency: true },
                  { id: "marketing", label: "Ngân sách Marketing", min: 0, max: 100, step: 1, unit: "trđ" },
                ].map((input) => (
                  <div key={input.id} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <label className="font-label-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-[0.2em]">
                        {input.label}
                      </label>
                      <span className="font-mono text-[#ce9f43] text-lg font-bold">
                        {input.isCurrency ? inputs[input.id as keyof typeof inputs].toLocaleString() : inputs[input.id as keyof typeof inputs]}
                        <span className="ml-1 text-[10px] opacity-60 font-normal">{input.unit}</span>
                      </span>
                    </div>
                    <div className="relative h-6 flex items-center">
                      <input
                        type="range"
                        min={input.min}
                        max={input.max}
                        step={input.step}
                        value={inputs[input.id as keyof typeof inputs]}
                        onChange={(e) => handleInputChange(input.id, Number(e.target.value))}
                        className="w-full h-1 bg-[#2a2420] appearance-none cursor-pointer accent-primary rounded-full transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Results Visualization */}
            <section className="col-span-12 md:col-span-8 space-y-8">
              <div className={`relative genshin-border p-1 flex flex-col transition-opacity duration-300 rounded-sm ${isLoading ? 'opacity-70' : 'opacity-100'}`}>
                <div className="genshin-border-inner"></div>
                <div className="relative bg-[#ce9f43] text-[#140e0b] p-12 flex flex-col items-center justify-center text-center overflow-hidden min-h-[320px]">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg width="100%" height="100%">
                      <pattern id="grid-sim" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                      </pattern>
                      <rect width="100%" height="100%" fill="url(#grid-sim)" />
                    </svg>
                  </div>

                  <span className="font-label-mono text-[11px] uppercase tracking-[0.5em] mb-4 relative flex items-center gap-2 font-bold">
                    Dự báo doanh thu tháng
                    {isLoading && <span className="material-symbols-outlined text-[14px] animate-spin">refresh</span>}
                  </span>
                  
                  <div className="text-display-xl text-[4.5rem] sm:text-[6rem] mb-8 relative break-all leading-none font-bold tracking-tighter decoration-double underline decoration-white/20">
                    {prediction.predictedRevenue.toLocaleString()}đ
                  </div>

                  <div className="flex flex-wrap justify-center gap-12 relative pt-8 border-t border-black/10 w-full max-w-lg">
                    <div className="flex flex-col items-center">
                      <span className="text-label-mono text-[10px] uppercase font-bold opacity-70">Lợi nhuận ròng</span>
                      <span className="text-headline-md font-bold text-[28px]">
                        {prediction.predictedProfit.toLocaleString()}đ
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-label-mono text-[10px] uppercase font-bold opacity-70">Lãi suất dự kiến</span>
                      <span className="text-headline-md font-bold text-[28px]">
                        {(prediction?.profitMargin || 0).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
 
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="genshin-border p-10 rounded-sm">
                  <div className="genshin-border-inner"></div>
                  <h3 className="font-label-mono text-xs uppercase text-primary font-bold mb-8 tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">receipt_long</span>
                    Chi phí vận hành
                  </h3>
                  <div className="space-y-5 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className="text-on-surface-variant font-mono text-xs uppercase">Nguyên vật liệu (COGS)</span>
                      <span className="font-mono text-[#ce9f43] font-bold">-{(prediction?.cogs || 0).toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
                      <span className="text-on-surface-variant font-mono text-xs uppercase">Vận hành & Marketing</span>
                      <span className="font-mono text-[#ce9f43] font-bold">-{(prediction?.operatingExp || 0).toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-on-surface font-bold font-mono text-xs uppercase">Tổng chi phí</span>
                      <span className="font-mono text-primary font-bold text-lg">-{((prediction?.cogs || 0) + (prediction?.operatingExp || 0)).toLocaleString()}đ</span>
                    </div>
                  </div>
                </div>

                <div className="genshin-border p-10 rounded-sm relative bg-surface-container-low/50">
                  <div className="genshin-border-inner"></div>
                  <h3 className="font-label-mono text-xs uppercase text-secondary font-bold mb-8 tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">psychology</span>
                    Phân tích thị trường AI
                  </h3>
                  <div className="relative z-10 h-full flex flex-col">
                    <p className="text-body-sm text-on-surface-variant italic leading-relaxed text-balance">
                      &quot;{prediction.insight}&quot;
                    </p>
                    <div className="mt-auto pt-6 flex justify-end">
                       <span className="material-symbols-outlined text-primary opacity-30 text-4xl">Paimon</span>
                       {/* Placeholder for Paimon if image available */}
                       <img src="https://vignette.wikia.nocookie.net/gensin-impact/images/1/1d/Paimon_Icon.png/revision/latest?cb=20210214011905" className="w-12 h-12 opacity-80" alt="Paimon" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <Footer />
      </main>
    </DashboardContainer>
  );
}
