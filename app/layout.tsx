import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

const fraunces = Fraunces({
  variable: "--font-headline",
  subsets: ["latin"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

import QuickActions from "@/components/layout/QuickActions";
import FloatingContact from "@/components/shared/FloatingContact";
import GenshinLoader from "@/components/shared/GenshinLoader";
import { SidebarProvider } from "@/lib/context/SidebarContext";

export const metadata: Metadata = {
  title: "BrewCast - Dự báo doanh thu cho quán cà phê",
  description: "Ứng dụng trí tuệ nhân tạo để tối ưu hóa nhân sự, tồn kho và dự báo dòng tiền chính xác cho mô hình F&B.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${fraunces.variable} ${beVietnamPro.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Outfit:wght@300;400;600;700&display=swap" 
          />
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
        />
      </head>
      <body className="min-h-full font-body">
        <SessionProvider>
          <Suspense fallback={null}>
            <GenshinLoader />
          </Suspense>
          <SidebarProvider>
            <div className="grain-overlay"></div>
            {children}
            <QuickActions />
            <FloatingContact />
          </SidebarProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
