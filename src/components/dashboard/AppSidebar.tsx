"use client";

import { useState } from "react";
import { Link, usePathname } from "@/i18n/routing";
import LogoutButton from "./LogoutButton";
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "../layout/LocaleSwitcher";

const EXPANDED_W = 260;
const COLLAPSED_W = 56;

export default function AppSidebar({
  children,
  completedCount = 0,
  totalCount = 1,
}: {
  children: React.ReactNode;
  completedCount?: number;
  totalCount?: number;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const sidebarW = collapsed ? COLLAPSED_W : EXPANDED_W;

  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const navLinks = [
    { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
    { href: "/learn/web", label: t("learn"), icon: BookOpen },
    { href: "/challenges", label: t("paths"), icon: Trophy },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside
        className="glass-panel"
        style={{
          width: `${sidebarW}px`,
          position: "fixed",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          zIndex: 50,
          top: 0,
          left: 0,
          bottom: 0,
          transition: "width .2s ease",
          overflow: "hidden",
        }}>
        {/* Logo */}
        <div
          style={{
            padding: collapsed ? "20px 0 14px" : "20px 18px 14px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            alignItems: collapsed ? "center" : "flex-start",
            flexDirection: "column",
          }}>
          <Link href="/dashboard" style={{ textDecoration: "none" }}>
            {collapsed ? (
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  background: "var(--color-primary)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "14px",
                  margin: "0 auto",
                }}>
                N
              </div>
            ) : (
              <>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    color: "var(--color-text-3)",
                    marginBottom: "4px",
                    whiteSpace: "nowrap",
                  }}>
                  Noctra Academy
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "var(--color-text)",
                    letterSpacing: "-.02em",
                    whiteSpace: "nowrap",
                  }}>
                  Dashboard
                </div>
              </>
            )}
          </Link>

          {/* Collapse Toggle - Absolute Positioned */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute -right-[12px] top-[24px] w-[24px] h-[24px] bg-[var(--color-surface-2)] border border-[var(--color-border-2)] rounded-md flex items-center justify-center text-[var(--color-text-3)] cursor-pointer z-[60] transition-all hover:text-[var(--color-text)] hover:border-[var(--color-primary)] hover:shadow-[0_0_10px_rgba(16,185,129,0.2)]"
            title={collapsed ? "Expand" : "Collapse"}>
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: collapsed ? "16px 4px" : "16px 8px" }}>
          {!collapsed && (
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: ".12em",
                color: "var(--color-text-3)",
                padding: "8px 10px 4px",
                fontFamily: "var(--font-mono)",
                whiteSpace: "nowrap",
              }}>
              {t("navigationTitle" as any) || "Navegación"}
            </div>
          )}

          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href as any}
                className={`relative flex items-center gap-2 rounded-lg no-underline mb-[2px] transition-all ${
                  collapsed
                    ? "py-2 justify-center"
                    : "py-2.5 px-3 justify-start"
                } ${
                  isActive
                    ? "text-[var(--color-text)] bg-[var(--color-surface-3)]"
                    : "text-[var(--color-text-2)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-2)]"
                }`}
                title={collapsed ? link.label : undefined}>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[20px] bg-[var(--color-primary)] rounded-r-md shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                )}

                <link.icon size={16} className="shrink-0" />
                {!collapsed && (
                  <span className="text-[13px] font-medium whitespace-nowrap">
                    {link.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Progress + Logout */}
        <div
          style={{
            padding: collapsed ? "12px 8px" : "12px 14px",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}>
          {!collapsed && (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "11px",
                  color: "var(--color-text-3)",
                  marginBottom: "6px",
                }}>
                <span>{t("globalProgress" as any) || "Progreso"}</span>
                <span
                  style={{ color: "var(--color-primary)", fontWeight: 600 }}>
                  {progressPercent}%
                </span>
              </div>
              <div
                style={{
                  height: "4px",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "99px",
                  overflow: "hidden",
                  marginBottom: "16px",
                }}>
                <div
                  style={{
                    height: "100%",
                    width: `${progressPercent}%`,
                    background:
                      "linear-gradient(90deg, var(--color-primary), #38bdf8)",
                    borderRadius: "99px",
                    transition: "width .5s ease",
                    boxShadow: "0 0 10px rgba(16,185,129,0.4)",
                  }}
                />
              </div>
              <div style={{ marginBottom: "16px" }}>
                <LocaleSwitcher />
              </div>
              <LogoutButton />
            </>
          )}
          {collapsed && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                alignItems: "center",
              }}>
              <div style={{ transform: "scale(0.8)" }}>
                <LocaleSwitcher />
              </div>
              <LogoutButton />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main
        style={{
          marginLeft: `${sidebarW}px`,
          flex: 1,
          padding: "32px 40px 80px",
          transition: "margin-left .2s ease",
        }}>
        {children}
      </main>
    </div>
  );
}
