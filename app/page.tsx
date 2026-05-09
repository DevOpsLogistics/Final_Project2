import Link from "next/link";
import NavbarLanding from "@/components/layout/NavbarLanding";
import Footer from "@/components/layout/Footer";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Page Background with Blur */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <img 
          src="/image/bg.png" 
          alt="" 
          className="w-full h-full object-cover opacity-[0.08] blur-[8px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-transparent to-surface/80" />
      </div>

      <NavbarLanding />

      <main className="pt-24 overflow-x-hidden">
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col md:flex-row items-stretch border-b border-outline-variant">
          <div className="w-full md:w-[60%] px-8 py-16 flex flex-col justify-center">
            <h1 className="text-display-xl text-on-surface mb-4 whitespace-pre-line leading-tight animate-slide-in">
              Doanh thu quán của bạn,{"\n"}dự đoán bằng dữ liệu thật.
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mb-10 animate-slide-in" style={{ animationDelay: "100ms" }}>
              Ứng dụng trí tuệ nhân tạo để tối ưu hóa nhân sự, tồn kho và dự báo dòng tiền chính xác đến 95%. Biến dữ liệu thô thành lợi nhuận thực tế cho mô hình F&B.
            </p>
            <div className="flex flex-wrap gap-6 mt-4">
              <button className="genshin-button">
                Bắt đầu miễn phí
              </button>
              <Link
                href="/simulator"
                className="genshin-border px-10 py-3.5 rounded-sm flex items-center justify-center font-label-mono text-label-mono uppercase tracking-widest text-[#ce9f43]"
              >
                <div className="genshin-border-inner"></div>
                Xem giả lập
              </Link>
            </div>
          </div>
          <div className="w-full md:w-[40%] relative min-h-[400px] md:min-h-0 border-l border-outline-variant">
            <img
              className="w-full h-full object-cover animate-slide-in"
              style={{ animationDelay: "200ms" }}
              alt="Cafe Interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE8jCHIw_9guLowszJu0BkFLsEXkf0kdiBlfZWFr4eEdp1t2BovGHoK5_njO8c3hQr5vNcx8ZIS_NqSlc7ypCFI6I1SDIU0yn65R-n946opm3kbQNtpHAPtJVlo1ceG3EF9SDqs7hMoCxXlQxNmQRKrPUegd7Igb0uj8h7GNV4zK7Y3V6XY-uh1GKz3eJ4Kk6axL4uVGtbA5n8hZ3YeDZj7iyhtSprRO-flCJVuDTUAWeKbSJIvsZqsvNuJPAldt6fTYIHvTPQCD8"
            />
            <div className="absolute bottom-8 left-8 bg-surface-container-low/95 backdrop-blur-md p-10 max-w-sm shadow-2xl rounded-xl border border-primary/30 animate-float hover-card">
              <div className="font-label-mono text-label-mono text-primary mb-2 uppercase tracking-wider">
                Dự báo doanh thu hôm nay
              </div>
              <div className="text-headline-md text-on-surface flex items-baseline gap-1">
                12.480.000<span className="text-body-sm">đ</span>
              </div>
              <div className="mt-4 flex items-center gap-1 text-secondary">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="font-label-mono text-label-mono">
                  +12.4% so với hôm qua
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Pull-Quote */}
        <section className="py-24 px-8 text-center bg-surface-bright border-b border-outline-variant">
          <div className="max-w-4xl mx-auto">
            <span className="material-symbols-outlined text-primary text-4xl mb-4">
              format_quote
            </span>
            <blockquote className="text-headline-md italic text-on-surface leading-relaxed animate-slide-in">
              “73% chủ quán nhỏ không biết doanh thu tháng tới.”
            </blockquote>
            <div className="mt-10 font-label-mono text-label-mono text-outline uppercase tracking-widest">
              — Báo cáo thị trường F&B Việt Nam 2023
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 px-8">
          <div className="mb-16">
            <h2 className="text-headline-lg text-on-surface">Vận hành thông minh</h2>
            <div className="h-1 w-24 bg-primary mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-24">
            <div className="md:col-span-5">
              <div className="text-display-xl text-primary opacity-20 mb-2">01</div>
              <h3 className="text-headline-md mb-4">Kết nối dữ liệu POS</h3>
              <p className="text-body-lg text-on-surface-variant">
                Tích hợp nhanh chóng với iPOS, KiotViet hoặc Sapo. BrewCast tự động đồng bộ lịch sử đơn hàng để bắt đầu phân tích hành vi khách hàng của bạn.
              </p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <div className="hairline p-4 bg-surface-container-lowest rounded-xl">
                <img
                  className="w-full aspect-video object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  alt="POS System"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4Ax3XD3J2D-gV0uEHbVtLDQK2gBtOy-TdszGSXSRzIHbnEOOn6Jl1b2MLrqzS__xBP7PQk5hubADpO1AOpLl7Q4csv57bznHnh5XSTwhjJvW-TZFW3j1XmM73-IjilNmj-Igb8mJdekVfbn91oB_V9vsLOP9VIoMheSXhLEDtTMEDAPaUZDGFVz3TQuIKjc5EkPl9Vl_cvoB7a1wDdY1nHWs3xv8Oo2xXBZ8nw8cnkCizcweYdNLqSvgE_8gOXIfQazFyJVKhapk"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-24">
            <div className="md:col-span-6 order-2 md:order-1">
              <div className="hairline p-4 bg-surface-container-lowest rounded-xl">
                <img
                  className="w-full aspect-[4/3] object-cover"
                  alt="AI Dashboard"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtakDXRcXefb_XULOSTrGiR5AV2Nxi9rI_T_SkHdsRrpJ2tFEj4NhAnXJ0JHQTP_B-y2OLTtChnHXSmAxBgF0aPCsvo0foOiCRfKbD87d4G2x4IDg068uIPNhxpFdjkjsQbSEb7qyYqEb8Bkc1kcspqMUgn0Qll8Tk5DG-ncPAEysXBjXl6hcsePQb3ORoD52y_OYD_-AX0Rfqzfpio77H1cjpcEL7lPXV3EH8uwqqRDzjmWv8KqNvuqE6VvKQNOrCeDMvisLurOI"
                />
              </div>
            </div>
            <div className="md:col-span-5 md:col-start-8 order-1 md:order-2">
              <div className="text-display-xl text-primary opacity-20 mb-2">02</div>
              <h3 className="text-headline-md mb-4">Dự đoán bằng AI</h3>
              <p className="text-body-lg text-on-surface-variant">
                Thuật toán của chúng tôi tính toán dựa trên thời tiết, sự kiện địa phương và dữ liệu lịch sử để đưa ra dự báo doanh thu từng giờ trong tương lai.
              </p>
            </div>
          </div>

          <div className="max-w-5xl mx-auto text-center">
            <div className="text-display-xl text-primary opacity-20 mb-2">03</div>
            <h3 className="text-headline-md mb-4">Tối ưu hóa vận hành</h3>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
              Nhận đề xuất cụ thể về số lượng nhân viên cần trực ca và định lượng nguyên vật liệu cần nhập, giúp giảm lãng phí đến 30%.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="p-10 bg-surface-container-high hairline shadow-lg hover-card rounded-xl">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 animate-float">
                  groups
                </span>
                <div className="font-label-mono text-label-mono uppercase font-bold mb-2">
                  Nhân sự
                </div>
                <div className="text-body-sm text-on-surface-variant">
                  Giảm chi phí nhân công dư thừa
                </div>
              </div>
              <div className="p-10 bg-surface-container-high hairline shadow-lg hover-card rounded-xl">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 animate-float" style={{ animationDelay: "200ms" }}>
                  inventory_2
                </span>
                <div className="font-label-mono text-label-mono uppercase font-bold mb-2">
                  Kho vận
                </div>
                <div className="text-body-sm text-on-surface-variant">
                  Dự báo nhập hàng thông minh
                </div>
              </div>
              <div className="p-10 bg-surface-container-high hairline shadow-lg hover-card rounded-xl">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 animate-float" style={{ animationDelay: "400ms" }}>
                  payments
                </span>
                <div className="font-label-mono text-label-mono uppercase font-bold mb-2">
                  Dòng tiền
                </div>
                <div className="text-body-sm text-on-surface-variant">
                  Kiểm soát lợi nhuận ròng
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
