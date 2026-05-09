"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import DashboardContainer from "@/components/layout/DashboardContainer";
import { useSession } from "next-auth/react";

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  
  // New States for UI Enrichment
  const [storeName, setStoreName] = useState("Hanoi Central Cafe");
  const [storeAddress, setStoreAddress] = useState("123 Phố Huế, Hai Bà Trưng, Hà Nội");
  const [notifications, setNotifications] = useState({
    forecast: true,
    inventory: true,
    marketing: false,
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/user/settings");
        if (res.ok) {
          const data = await res.json();
          setName(data.name || session?.user?.name || "");
          setStoreName(data.storeName || "Hanoi Central Cafe");
          setStoreAddress(data.storeAddress || "123 Phố Huế, Hai Bà Trưng, Hà Nội");
          if (data.notifications) {
            setNotifications(data.notifications);
          }
        }
      } catch (e) {
        console.error("Failed to fetch settings", e);
      }
    };

    if (session?.user) {
      fetchSettings();
    }
  }, [session]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    setIsSaving(true);
    setMessage("");

    try {
      // 1. Lưu tên
      const resProfile = await fetch("/api/user/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      // 2. Lưu Cửa hàng + Preferences
      const resSettings = await fetch("/api/user/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeName, storeAddress, notifications }),
      });

      if (resProfile.ok && resSettings.ok) {
        await update({ ...session, user: { ...session?.user, name } });
        setMessage("✅ Đã đồng bộ cấu hình vào Hệ thống MongoDB!");
      } else {
        setMessage(`❌ Lỗi cập nhật, có thể kết nối đứt đoạn.`);
      }
    } catch (error) {
      setMessage("❌ Lỗi kết nối server.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setIsSaving(true);
      try {
        const res = await fetch("/api/user/upload-avatar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: base64String }),
        });
        if (res.ok) {
          const data = await res.json();
          await update({ 
            ...session,
            user: { ...session?.user, image: data.url }
          });
          setMessage("✅ Đã cập nhật ảnh đại diện!");
          window.location.reload();
        }
      } catch (err) {
        setMessage("❌ Lỗi tải ảnh.");
      } finally {
        setIsSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <DashboardContainer>
        <main className="flex-1 pt-32 px-0 pb-0 overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 pb-24">
            <header className="mb-12">
              <h1 className="text-display-md text-on-surface font-bold">Cài đặt hệ thống</h1>
              <p className="text-body-md text-on-surface-variant font-mono uppercase tracking-widest mt-2">
                Cá nhân hóa trải nghiệm & Quản lý cửa hàng
              </p>
            </header>

            <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Cột trái: Hồ sơ & Gói dịch vụ */}
              <div className="lg:col-span-4 space-y-8 sticky top-8">
                <div className="bg-surface-container-low p-8 rounded-2xl hairline flex flex-col items-center">
                  <div className="relative group">
                    {session?.user?.image ? (
                      <img 
                        src={session.user.image} 
                        alt="Avatar" 
                        className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-primary/20 transition-all group-hover:brightness-75"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center text-on-primary text-4xl font-bold mb-6">
                        {name?.charAt(0) || "U"}
                      </div>
                    )}
                    <label className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                      <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
                      <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                    </label>
                  </div>
                  
                  <h2 className="text-headline-sm text-on-surface text-center mb-1">{name}</h2>
                  <p className="text-label-mono text-on-surface-variant uppercase text-[10px] mb-6">Chủ cửa hàng</p>
                  
                  <label className="w-full py-2 border border-outline rounded-lg text-label-mono text-xs uppercase hover:bg-surface-container-high transition-all text-center cursor-pointer block">
                    Chỉnh sửa ảnh
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>

                <div className="bg-[#2a1d19] p-8 rounded-2xl border border-primary/30 relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
                  <h4 className="text-label-mono text-xs uppercase text-primary font-bold mb-4">Gói dịch vụ hiện tại</h4>
                  <p className="text-headline-md text-white font-bold mb-2">BrewCast Pro</p>
                  <p className="text-body-sm text-primary-container mb-6 opacity-80">Hết hạn: 12/12/2026</p>
                  <button className="w-full bg-primary text-on-primary py-2 rounded-lg font-label-mono text-[10px] uppercase font-bold tracking-widest hover:brightness-110 transition-all">
                    Nâng cấp ngay
                  </button>
                </div>
              </div>

              {/* Cột phải: Form cài đặt */}
              <form onSubmit={handleUpdateProfile} className="lg:col-span-8 space-y-8 flex flex-col">
                {/* Section 1: Personal info */}
                <section className="bg-surface-container-lowest p-8 rounded-2xl hairline">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="material-symbols-outlined text-primary">person</span>
                    <h3 className="text-headline-sm text-on-surface">Thông tin cá nhân</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-label-mono text-xs uppercase text-on-surface-variant">Họ và tên</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-surface-container-high border-none p-4 rounded-lg focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-label-mono text-xs uppercase text-on-surface-variant">Email</label>
                      <input 
                        type="email" 
                        value={session?.user?.email || ""} 
                        disabled
                        className="w-full bg-surface-container-low border-none p-4 rounded-lg text-on-surface-variant opacity-50 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </section>

                {/* Section 2: Store info */}
                <section className="bg-surface-container-lowest p-8 rounded-2xl hairline">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="material-symbols-outlined text-primary">storefront</span>
                    <h3 className="text-headline-sm text-on-surface">Chi tiết cửa hàng</h3>
                  </div>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-6">
                      <div className="space-y-2">
                        <label className="text-label-mono text-xs uppercase text-on-surface-variant">Tên cửa hàng</label>
                        <input 
                          type="text" 
                          value={storeName}
                          onChange={(e) => setStoreName(e.target.value)}
                          className="w-full bg-surface-container-high border-none p-4 rounded-lg focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-label-mono text-xs uppercase text-on-surface-variant">Địa chỉ kinh doanh</label>
                        <textarea 
                          value={storeAddress}
                          onChange={(e) => setStoreAddress(e.target.value)}
                          className="w-full bg-surface-container-high border-none p-4 rounded-lg focus:ring-1 focus:ring-primary outline-none h-24 resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 3: Notifications */}
                <section className="bg-surface-container-lowest p-8 rounded-2xl hairline">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="material-symbols-outlined text-primary">notifications_active</span>
                    <h3 className="text-headline-sm text-on-surface">Thông báo & Cảnh báo</h3>
                  </div>
                  <div className="space-y-2">
                    {[
                      { key: 'forecast', label: 'Báo cáo dự báo hàng ngày', desc: 'Nhận tóm tắt doanh thu dự kiến vào mỗi 7h sáng.' },
                      { key: 'inventory', label: 'Cảnh báo tồn kho thấp', desc: 'Thông báo khi nguyên liệu còn dưới mức tối thiểu.' },
                      { key: 'marketing', label: 'Gợi ý khuyến mãi AI', desc: 'Nhận thông báo khi AI tìm thấy cơ hội tăng doanh thu.' },
                    ].map((pref) => (
                      <div key={pref.key} className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-transparent hover:border-outline-variant transition-all">
                        <div className="max-w-[80%]">
                          <p className="text-on-surface font-bold text-sm mb-1 uppercase tracking-wider">{pref.label}</p>
                          <p className="text-on-surface-variant text-xs">{pref.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={notifications[pref.key as keyof typeof notifications]}
                            onChange={() => setNotifications(prev => ({ ...prev, [pref.key]: !prev[pref.key as keyof typeof notifications] }))}
                            className="sr-only peer" 
                          />
                          <div className="w-11 h-6 bg-surface-variant/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section 4: Security */}
                <section className="bg-surface-container-lowest p-8 rounded-2xl hairline">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="material-symbols-outlined text-error">security</span>
                    <h3 className="text-headline-sm text-on-surface">Bảo mật & Tài khoản</h3>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <button type="button" className="border border-outline text-on-surface px-8 py-3 rounded-lg font-label-mono text-[10px] uppercase tracking-widest hover:bg-surface-container-low transition-all">
                      Đổi mật khẩu
                    </button>
                    <button type="button" className="border border-error/50 text-error px-8 py-3 rounded-lg font-label-mono text-[10px] uppercase tracking-widest hover:bg-error/10 transition-all">
                      Xóa dữ liệu cửa hàng
                    </button>
                  </div>
                </section>

                {/* Action Bar */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-outline-variant">
                  {message ? (
                    <div className={`p-4 rounded-lg text-sm flex-1 ${message.includes("thành công") || message.includes("MongoDB") ? 'bg-secondary-container/50 text-secondary' : 'bg-error-container/50 text-error'}`}>
                      {message}
                    </div>
                  ) : (
                    <div className="flex-1 text-on-surface-variant text-sm">
                      Đảm bảo thông tin cửa hàng chính xác để AI dự báo tốt nhất.
                    </div>
                  )}
                  <button 
                    type="submit"
                    disabled={isSaving}
                    className="bg-primary text-on-primary px-12 py-4 rounded-xl font-label-mono text-sm font-bold uppercase tracking-widest hover:brightness-110 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:hover:translate-y-0 w-full sm:w-auto shadow-lg shadow-primary/20"
                  >
                    {isSaving ? "Đang lưu..." : "Lưu tất cả thay đổi"}
                  </button>
                </div>
              </form>
            </div>
          </div>
          <Footer />
        </main>
    </DashboardContainer>
  );
}
