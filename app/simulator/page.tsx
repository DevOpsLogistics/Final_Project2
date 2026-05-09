"use client";

import { useState, useEffect } from "react";
import DashboardContainer from "@/components/layout/DashboardContainer";
import Footer from "@/components/layout/Footer";

const LOCATION_OPTIONS = [
  { value: "Gần khu vực trường học", label: "Gần trường học" },
  { value: "Gần khu dân cư", label: "Gần khu dân cư" },
  { value: "Gần khu vực văn phòng", label: "Gần văn phòng" },
];

export default function SimulatorPage() {
  const [inputs, setInputs] = useState({
    avgPrice: 25000,
    customersPerDay: 100,
    location: "Gần khu vực trường học",
    hasSeating: true,
    hasDelivery: true,
    staffCount: 3,
    allowStudentStudy: false,
    area: 50,
    competitors: 3,
  });

  const [prediction, setPrediction] = useState({
    predictedDailyRevenue: 0,
    predictedMonthlyRevenue: 0,
    predictedProfit: 0,
    cogs: 0,
    staffCost: 0,
    rentCost: 0,
    operatingExp: 0,
    profitMargin: 0,
    insight: "Đang tải dữ liệu...",
    modelType: "",
    dataPoints: 0,
    similarCafes: [] as any[],
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchPrediction = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(inputs),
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

  const handleSliderChange = (key: string, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleToggleChange = (key: string) => {
    setInputs((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  const handleLocationChange = (value: string) => {
    setInputs((prev) => ({ ...prev, location: value }));
  };

  return (
    <DashboardContainer>
      <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
        <div className="flex-1 px-8 pb-24">
          <header className="mb-12 relative">
            <h1 className="text-headline-lg text-[#ce9f43] font-bold uppercase tracking-tight">Prediction Lab</h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mt-4 font-mono uppercase text-xs tracking-widest opacity-70">
            </p>
            <div className="absolute top-0 right-0 opacity-20 pointer-events-none translate-x-1/4 -translate-y-1/4">
              <span className="material-symbols-outlined text-[120px] text-primary">auto_awesome</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* ===== INPUT CONTROLS — 9 BIẾN ĐỀ BÀI ===== */}
            <section className="col-span-12 md:col-span-5 genshin-border p-10 h-fit rounded-sm">
              <div className="genshin-border-inner"></div>
              <h2 className="text-headline-md text-[20px] text-[#ce9f43] font-bold mb-8 uppercase tracking-widest flex items-center gap-3">

                Biến số đầu vào
              </h2>

              <div className="space-y-7 relative z-10">
                {/* 1. Giá trung bình 1 ly */}
                <SliderInput
                  id="avgPrice"
                  label="Giá trung bình 1 ly"
                  min={10000}
                  max={80000}
                  step={1000}
                  value={inputs.avgPrice}
                  unit="đ"
                  isCurrency
                  onChange={handleSliderChange}
                />

                {/* 2. Lượng khách/ngày */}
                <SliderInput
                  id="customersPerDay"
                  label="Lượng khách / ngày"
                  min={10}
                  max={600}
                  step={5}
                  value={inputs.customersPerDay}
                  unit="khách"
                  onChange={handleSliderChange}
                />

                {/* 3. Vị trí */}
                <div className="space-y-3">
                  <label className="font-label-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-[0.2em]">
                    Vị trí quán
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {LOCATION_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => handleLocationChange(opt.value)}
                        className={`px-4 py-2 rounded-sm text-xs font-mono font-bold uppercase tracking-wider transition-all border ${inputs.location === opt.value
                          ? "bg-primary text-on-primary border-primary shadow-[0_0_15px_rgba(182,141,64,0.4)]"
                          : "bg-transparent text-on-surface-variant border-outline-variant hover:border-primary/50"
                          }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4, 5, 7 — Toggle switches */}
                <div className="space-y-4">
                  <label className="font-label-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-[0.2em]">
                    Đặc điểm quán
                  </label>
                  <div className="grid grid-cols-1 gap-3">
                    <ToggleSwitch
                      label="Có chỗ ngồi không?"
                      checked={inputs.hasSeating}
                      onChange={() => handleToggleChange("hasSeating")}
                    />
                    <ToggleSwitch
                      label="Có delivery không?"
                      checked={inputs.hasDelivery}
                      onChange={() => handleToggleChange("hasDelivery")}
                    />
                    <ToggleSwitch
                      label="Cho SV ngồi học lâu?"
                      checked={inputs.allowStudentStudy}
                      onChange={() => handleToggleChange("allowStudentStudy")}
                    />
                  </div>
                </div>

                {/* 6. Số nhân viên */}
                <SliderInput
                  id="staffCount"
                  label="Số nhân viên"
                  min={1}
                  max={15}
                  step={1}
                  value={inputs.staffCount}
                  unit="người"
                  onChange={handleSliderChange}
                />

                {/* 8. Diện tích quán */}
                <SliderInput
                  id="area"
                  label="Diện tích quán"
                  min={10}
                  max={300}
                  step={5}
                  value={inputs.area}
                  unit="m²"
                  onChange={handleSliderChange}
                />

                {/* 9. Số đối thủ */}
                <SliderInput
                  id="competitors"
                  label="Số đối thủ (bán kính 500m)"
                  min={0}
                  max={20}
                  step={1}
                  value={inputs.competitors}
                  unit="quán"
                  onChange={handleSliderChange}
                />
              </div>
            </section>

            {/* ===== RESULTS ===== */}
            <section className="col-span-12 md:col-span-7 space-y-8">
              {/* Main Revenue Display */}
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

                  <div className="text-display-xl text-[3.5rem] sm:text-[5rem] mb-4 relative leading-none font-bold tracking-tighter">
                    {prediction.predictedMonthlyRevenue.toLocaleString()}đ
                  </div>

                  <div className="flex flex-wrap justify-center gap-8 sm:gap-12 relative pt-6 border-t border-black/10 w-full max-w-2xl">
                    <div className="flex flex-col items-center">
                      <span className="text-label-mono text-[10px] uppercase font-bold opacity-70">Doanh thu/ngày</span>
                      <span className="text-headline-md font-bold text-[24px]">
                        {prediction.predictedDailyRevenue.toLocaleString()}đ
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-label-mono text-[10px] uppercase font-bold opacity-70">Lợi nhuận ròng</span>
                      <span className="text-headline-md font-bold text-[24px]">
                        {prediction.predictedProfit.toLocaleString()}đ
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-label-mono text-[10px] uppercase font-bold opacity-70">Biên lợi nhuận</span>
                      <span className="text-headline-md font-bold text-[24px]">
                        {(prediction?.profitMargin || 0).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cost Breakdown + AI Insight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="genshin-border p-10 rounded-sm">
                  <div className="genshin-border-inner"></div>
                  <h3 className="font-label-mono text-xs uppercase text-primary font-bold mb-8 tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">receipt_long</span>
                    Chi phí vận hành / tháng
                  </h3>
                  <div className="space-y-5 relative z-10">
                    <CostRow label="Nguyên vật liệu (COGS)" value={prediction.cogs} />
                    <CostRow label="Nhân sự" value={prediction.staffCost} />
                    <CostRow label="Thuê mặt bằng" value={prediction.rentCost} />
                    <div className="flex justify-between items-center border-t border-outline-variant/30 pt-4">
                      <span className="text-on-surface font-bold font-mono text-xs uppercase">Tổng chi phí</span>
                      <span className="font-mono text-primary font-bold text-lg">
                        -{((prediction?.cogs || 0) + (prediction?.operatingExp || 0)).toLocaleString()}đ
                      </span>
                    </div>
                  </div>
                </div>

                <div className="genshin-border p-10 rounded-sm relative bg-surface-container-low/50">
                  <div className="genshin-border-inner"></div>
                  <h3 className="font-label-mono text-xs uppercase text-secondary font-bold mb-8 tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">psychology</span>
                    Phân tích AI ({prediction.modelType || "k-NN"})
                  </h3>
                  <div className="relative z-10 h-full flex flex-col">
                    <p className="text-body-sm text-on-surface-variant italic leading-relaxed text-balance">
                      &quot;{prediction.insight}&quot;
                    </p>
                    {prediction.dataPoints > 0 && (
                      <div className="mt-4 pt-4 border-t border-outline-variant/20">
                        <span className="text-[10px] font-mono text-on-surface-variant uppercase">
                          Dữ liệu huấn luyện: {prediction.dataPoints} bản ghi
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Similar Cafes */}
              {prediction.similarCafes && prediction.similarCafes.length > 0 && (
                <div className="genshin-border p-10 rounded-sm">
                  <div className="genshin-border-inner"></div>
                  <h3 className="font-label-mono text-xs uppercase text-primary font-bold mb-6 tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">store</span>
                    Quán tương đồng nhất trong dữ liệu
                  </h3>
                  <div className="space-y-4 relative z-10">
                    {prediction.similarCafes.map((cafe: any, i: number) => (
                      <div key={i} className="flex flex-wrap items-center justify-between py-3 border-b border-outline-variant/20 last:border-0 gap-2">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center font-mono">
                            #{i + 1}
                          </span>
                          <span className="text-body-sm text-on-surface">{cafe.location}</span>
                        </div>
                        <div className="flex gap-4 text-[11px] font-mono text-on-surface-variant">
                          <span>{cafe.customersPerDay} khách/ngày</span>
                          <span>{cafe.avgPrice?.toLocaleString()}đ/ly</span>
                          <span>{cafe.area}m²</span>
                          <span className="text-primary font-bold">
                            ~{cafe.estimatedDailyRevenue?.toLocaleString()}đ/ngày
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
        <Footer />
      </main>
    </DashboardContainer>
  );
}

/* ===== SUB-COMPONENTS ===== */

function SliderInput({
  id,
  label,
  min,
  max,
  step,
  value,
  unit,
  isCurrency,
  onChange,
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
  isCurrency?: boolean;
  onChange: (key: string, value: number) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <label className="font-label-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-[0.2em]">
          {label}
        </label>
        <span className="font-mono text-[#ce9f43] text-lg font-bold">
          {isCurrency ? value.toLocaleString() : value}
          <span className="ml-1 text-[10px] opacity-60 font-normal">{unit}</span>
        </span>
      </div>
      <div className="relative h-6 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(id, Number(e.target.value))}
          className="w-full h-1 bg-[#2a2420] appearance-none cursor-pointer accent-primary rounded-full transition-all"
        />
      </div>
    </div>
  );
}

function ToggleSwitch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      onClick={onChange}
      className="flex items-center justify-between w-full py-2 group"
    >
      <span className="text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
        {label}
      </span>
      <div
        className={`w-11 h-6 flex items-center rounded-full px-1 transition-colors duration-300 cursor-pointer ${checked ? "bg-primary" : "bg-[#2a2420] border border-outline-variant"
          }`}
      >
        <div
          className={`w-4 h-4 rounded-full shadow-md transition-transform duration-300 ${checked ? "translate-x-5 bg-white" : "translate-x-0 bg-on-surface-variant"
            }`}
        />
      </div>
    </button>
  );
}

function CostRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-on-surface-variant font-mono text-xs uppercase">{label}</span>
      <span className="font-mono text-[#ce9f43] font-bold">-{(value || 0).toLocaleString()}đ</span>
    </div>
  );
}
