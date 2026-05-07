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
          <header className="mb-12">
            <h1 className="text-headline-lg text-on-surface">Prediction Lab</h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mt-4">
              Giả lập các kịch bản kinh doanh khác nhau để tối ưu hóa chiến lược vận hành và marketing.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Input Controls */}
            <section className="col-span-12 md:col-span-4 space-y-10 bg-surface-container-high p-10 hairline h-fit rounded-lg">
              <h2 className="text-headline-md text-[24px]">Biến số đầu vào</h2>

              <div className="space-y-6">
                {[
                  { id: "footfall", label: "Lượng khách vãng lai", min: 100, max: 5000, step: 100, unit: "khách/ngày" },
                  { id: "conversion", label: "Tỷ lệ chuyển đổi", min: 1, max: 100, step: 1, unit: "%" },
                  { id: "averageBill", label: "Giá trị đơn bình quân", min: 5000, max: 500000, step: 5000, unit: "đ", isCurrency: true },
                  { id: "marketing", label: "Ngân sách Marketing", min: 0, max: 100, step: 1, unit: "trđ" },
                ].map((input) => (
                  <div key={input.id} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <label className="font-label-mono text-label-mono uppercase font-bold text-on-surface-variant">
                        {input.label}
                      </label>
                      <span className="text-number-display text-primary text-body-md">
                        {input.isCurrency ? inputs[input.id as keyof typeof inputs].toLocaleString() : inputs[input.id as keyof typeof inputs]}
                        <span className="ml-1 text-body-sm italic">{input.unit}</span>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={input.min}
                      max={input.max}
                      step={input.step}
                      value={inputs[input.id as keyof typeof inputs]}
                      onChange={(e) => handleInputChange(input.id, Number(e.target.value))}
                      className="w-full h-1.5 bg-outline-variant appearance-none cursor-pointer accent-primary rounded-full transition-all hover:bg-outline"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Results Visualization */}
            <section className="col-span-12 md:col-span-8 space-y-8">
              <div className={`bg-primary text-on-primary p-12 flex flex-col items-center justify-center text-center hairline shadow-inner relative overflow-hidden rounded-lg min-h-[320px] transition-opacity duration-300 ${isLoading ? 'opacity-70' : 'opacity-100'}`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <svg width="100%" height="100%">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                <span className="text-label-mono text-[10px] uppercase tracking-[0.4em] mb-4 relative flex items-center gap-2">
                  Dự báo doanh thu tháng
                  {isLoading && <span className="material-symbols-outlined text-[14px] animate-spin">refresh</span>}
                </span>
                <div className="text-display-xl text-[4rem] sm:text-[5rem] mb-6 relative break-all leading-none">
                  {prediction.predictedRevenue.toLocaleString()}đ
                </div>
                <div className="flex flex-wrap justify-center gap-10 relative">
                  <div className="flex flex-col items-center">
                    <span className="text-label-mono text-[10px] uppercase opacity-70">Lợi nhuận ròng</span>
                    <span className="text-headline-md text-on-primary">
                      {prediction.predictedProfit.toLocaleString()}đ
                    </span>
                  </div>
                  <div className="hidden sm:block w-[1px] bg-on-primary/20 h-10"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-label-mono text-[10px] uppercase opacity-70">Lãi suất dự kiến</span>
                    <span className="text-headline-md text-on-primary">
                      {prediction.profitMargin.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-high p-10 hairline rounded-lg">
                  <h3 className="font-label-mono text-label-mono uppercase text-primary mb-6">Chi phí vận hành</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-body-sm">
                      <span className="text-on-surface-variant">Nguyên vật liệu (COGS)</span>
                      <span className="font-mono text-on-surface">-{prediction.cogs.toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between items-center text-body-sm">
                      <span className="text-on-surface-variant">Vận hành & Marketing</span>
                      <span className="font-mono text-on-surface">-{prediction.operatingExp.toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between items-center text-body-sm font-bold border-t border-outline-variant pt-4">
                      <span className="text-on-surface">Tổng chi phí</span>
                      <span className="font-mono text-on-surface">-{(prediction.cogs + prediction.operatingExp).toLocaleString()}đ</span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-low p-10 hairline rounded-lg flex flex-col">
                  <h3 className="font-label-mono text-label-mono uppercase text-secondary mb-6">Insight Giả Lập AI</h3>
                  <p className="text-body-sm text-on-surface-variant italic flex-1">
                    &quot;{prediction.insight}&quot;
                  </p>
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
