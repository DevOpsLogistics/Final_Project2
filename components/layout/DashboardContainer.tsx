"use client";

import { useSidebar } from "@/lib/context/SidebarContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { clsx } from "clsx";

interface DashboardContainerProps {
  children: React.ReactNode;
}

export default function DashboardContainer({ children }: DashboardContainerProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <div className={clsx(
        "flex-1 flex flex-col min-w-0 transition-all duration-500 ease-in-out",
        isCollapsed ? "md:ml-20" : "md:ml-64"
      )}>
        <Navbar />
        {children}
      </div>
    </div>
  );
}
