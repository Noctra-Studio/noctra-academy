"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Navbar } from "./Navbar";

export function AppShell({
  children,
  sidebar,
}: {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar />
      <div className="flex relative">
        {/* Sidebar slot */}
        <aside
          className={cn(
            "fixed left-0 top-14 h-[calc(100vh-56px)] w-[260px] z-40",
            "bg-[var(--color-surface)] border-r border-[var(--color-border)]",
            "transition-transform duration-300",
            !sidebarOpen && "-translate-x-full",
          )}>
          {sidebar}
        </aside>

        {/* Main content */}
        <main
          className={cn(
            "flex-1 min-h-[calc(100vh-56px)] transition-all duration-300",
            sidebarOpen ? "md:ml-[260px]" : "ml-0",
          )}>
          {children}
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden top-14"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
