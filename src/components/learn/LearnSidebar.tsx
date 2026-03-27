"use client";

import { useState, useMemo, useEffect } from "react";
import { Link, useRouter, usePathname } from "@/i18n/routing";
import { Search, Menu, X, Settings } from "lucide-react";
import { PathId, LearningPath, Phase, Module } from "@/data/types";
import { ALL_PATHS } from "@/data";
import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "../layout/LocaleSwitcher";

const PATH_COLORS: Record<PathId, string> = {
  web: "#38bdf8",
  "python-linux": "#facc15",
  "ai-engineering": "#e879f9",
  "english-dev": "#4ade80",
};

export default function LearnSidebar({
  currentPath,
  progress = 12,
}: {
  currentPath: LearningPath;
  progress?: number;
}) {
  const t = useTranslations("learn.sidebar");
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close menu on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const filteredPhases = useMemo(() => {
    if (!searchQuery) return currentPath.phases;
    return currentPath.phases.filter(
      (phase: Phase) =>
        phase.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phase.modules.some(
          (m: Module) =>
            m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.topics.some((t) =>
              t.title.toLowerCase().includes(searchQuery.toLowerCase()),
            ),
        ),
    );
  }, [currentPath, searchQuery]);

  return (
    <>
      <aside
        style={{
          width: "260px",
          position: "fixed",
          height: "100vh",
          background: "#0f1420",
          borderRight: "1px solid #1e2a42",
          display: "flex",
          flexDirection: "column",
          zIndex: 50,
        }}
        className="md:block hidden" // Hide by default on mobile, show on md and up
      >
        {/* ZONA 1: Logo */}
        <div
          style={{
            padding: "20px 18px 14px",
            borderBottom: "1px solid #1e2a42",
          }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              color: "#64748b",
              marginBottom: "4px",
            }}>
            Noctra Academy
          </div>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 700,
              color: "#e2e8f0",
              letterSpacing: "-.02em",
            }}>
            {currentPath.title}
          </div>
          <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
            {t("pathProgress", { pathName: currentPath.title })}
          </div>
        </div>

        {/* ZONA 2: Search */}
        <div
          style={{ padding: "10px 12px", borderBottom: "1px solid #1e2a42" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
            }}>
            <Search
              size={14}
              style={{
                position: "absolute",
                left: "10px",
                color: "#64748b",
                pointerEvents: "none",
              }}
            />
            <input
              style={{
                width: "100%",
                background: "#141928",
                border: "1px solid #1e2a42",
                borderRadius: "7px",
                padding: "6px 10px 6px 32px",
                color: "#e2e8f0",
                fontFamily: "var(--font-sora)",
                fontSize: "12px",
                outline: "none",
              }}
              placeholder={t("searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* ZONA 3: Meta stats */}
        <div style={{ padding: "10px 14px 6px" }}>
          {[
            { label: "Duración", value: "72 semanas" },
            { label: "Ritmo", value: "10+ hrs / semana" },
            { label: "Paths", value: "4 rutas" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "4px 0",
                fontSize: "11px",
                color: "#64748b",
                borderBottom: i < 2 ? "1px solid #1e2a42" : "none",
              }}>
              <span>{stat.label}</span>
              <span style={{ color: "#94a3b8", fontWeight: 600 }}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* ZONA 4: Nav de fases */}
        <div style={{ padding: "8px", flex: 1, overflowY: "auto" }}>
          <div
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: ".12em",
              color: "#64748b",
              padding: "8px 10px 4px",
              fontFamily: "'JetBrains Mono', monospace",
            }}>
            Phases
          </div>

          {filteredPhases.map((phase: Phase, idx: number) => {
            const phColor = (PATH_COLORS as any)[currentPath.id] || "#3b82f6";
            const isActive = pathname.includes(phase.id);

            return (
              <Link
                key={phase.id}
                href={`/learn/${currentPath.id}/${phase.id}` as any}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "7px 10px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  marginBottom: "1px",
                  transition: "background .15s",
                  cursor: "pointer",
                  background: isActive ? "#1a2035" : "transparent",
                  borderLeft: isActive ? `2px solid ${phColor}` : "none",
                  paddingLeft: isActive ? "8px" : "10px",
                }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: phColor,
                    background: `rgba(${parseInt(phColor.slice(1, 3), 16)}, ${parseInt(phColor.slice(3, 5), 16)}, ${parseInt(phColor.slice(5, 7), 16)}, 0.12)`,
                    borderRadius: "4px",
                    padding: "2px 4px",
                    minWidth: "22px",
                    textAlign: "center",
                  }}>
                  W{idx}
                </span>

                <span
                  style={{
                    fontSize: "12px",
                    color: isActive ? "#e2e8f0" : "#94a3b8",
                    lineHeight: 1.3,
                  }}>
                  {phase.title}
                </span>
              </Link>
            );
          })}
        </div>

        {/* ZONA 5: Progress bar */}
        <div style={{ padding: "12px 14px", borderTop: "1px solid #1e2a42" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "11px",
              color: "#64748b",
              marginBottom: "6px",
            }}>
            <span>{t("globalProgress")}</span>
            <span style={{ color: "#10b981", fontWeight: 600 }}>
              {progress}%
            </span>
          </div>
          <div
            style={{
              height: "4px",
              background: "#1a2035",
              borderRadius: "99px",
              overflow: "hidden",
              marginBottom: "16px",
            }}>
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #10b981, #3b82f6)",
                borderRadius: "99px",
                transition: "width .5s ease",
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <LocaleSwitcher />
          </div>
        </div>
      </aside>

      {/* Hamburger Toggle (Mobile Only) */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 60,
          background: "#141928",
          border: "1px solid #1e2a42",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#e2e8f0",
          cursor: "pointer",
        }}
        className="md:hidden">
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(2px)",
            zIndex: 45,
          }}
          className="md:hidden"
        />
      )}

      {/* Mobile Sidebar (Drawer) */}
      <aside
        style={{
          width: "260px",
          position: "fixed",
          height: "100vh",
          background: "#0f1420",
          borderRight: "1px solid #1e2a42",
          display: "flex",
          flexDirection: "column",
          zIndex: 50,
          transform: isMobileMenuOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
        }}
        className="md:hidden" // Show only on mobile
      >
        {/* ZONA 1: Logo */}
        <div
          style={{
            padding: "20px 18px 14px",
            borderBottom: "1px solid #1e2a42",
          }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              color: "#64748b",
              marginBottom: "4px",
            }}>
            Noctra Academy
          </div>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 700,
              color: "#e2e8f0",
              letterSpacing: "-.02em",
            }}>
            {currentPath.title}
          </div>
          <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
            {t("pathProgress", { pathName: currentPath.title })}
          </div>
        </div>

        {/* ZONA 2: Search */}
        <div
          style={{ padding: "10px 12px", borderBottom: "1px solid #1e2a42" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
            }}>
            <Search
              size={14}
              style={{
                position: "absolute",
                left: "10px",
                color: "#64748b",
                pointerEvents: "none",
              }}
            />
            <input
              style={{
                width: "100%",
                background: "#141928",
                border: "1px solid #1e2a42",
                borderRadius: "7px",
                padding: "6px 10px 6px 32px",
                color: "#e2e8f0",
                fontFamily: "var(--font-sora)",
                fontSize: "12px",
                outline: "none",
              }}
              placeholder={t("searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* ZONA 3: Meta stats */}
        <div style={{ padding: "10px 14px 6px" }}>
          {[
            { label: "Duración", value: "72 semanas" },
            { label: "Ritmo", value: "10+ hrs / semana" },
            { label: "Paths", value: "4 rutas" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "4px 0",
                fontSize: "11px",
                color: "#64748b",
                borderBottom: i < 2 ? "1px solid #1e2a42" : "none",
              }}>
              <span>{stat.label}</span>
              <span style={{ color: "#94a3b8", fontWeight: 600 }}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* ZONA 4: Nav de fases */}
        <div style={{ padding: "8px", flex: 1, overflowY: "auto" }}>
          <div
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: ".12em",
              color: "#64748b",
              padding: "8px 10px 4px",
              fontFamily: "'JetBrains Mono', monospace",
            }}>
            Phases
          </div>

          {filteredPhases.map((phase: Phase, idx: number) => {
            const phColor = (PATH_COLORS as any)[currentPath.id] || "#3b82f6";
            const isActive = pathname.includes(phase.id);

            return (
              <Link
                key={phase.id}
                href={`/learn/${currentPath.id}/${phase.id}` as any}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "7px 10px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  marginBottom: "1px",
                  transition: "background .15s",
                  cursor: "pointer",
                  background: isActive ? "#1a2035" : "transparent",
                  borderLeft: isActive ? `2px solid ${phColor}` : "none",
                  paddingLeft: isActive ? "8px" : "10px",
                }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: phColor,
                    background: `rgba(${parseInt(phColor.slice(1, 3), 16)}, ${parseInt(phColor.slice(3, 5), 16)}, ${parseInt(phColor.slice(5, 7), 16)}, 0.12)`,
                    borderRadius: "4px",
                    padding: "2px 4px",
                    minWidth: "22px",
                    textAlign: "center",
                  }}>
                  W{idx}
                </span>

                <span
                  style={{
                    fontSize: "12px",
                    color: isActive ? "#e2e8f0" : "#94a3b8",
                    lineHeight: 1.3,
                  }}>
                  {phase.title}
                </span>
              </Link>
            );
          })}
        </div>

        {/* ZONA 5: Progress bar */}
        <div style={{ padding: "12px 14px", borderTop: "1px solid #1e2a42" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "11px",
              color: "#64748b",
              marginBottom: "6px",
            }}>
            <span>{t("globalProgress")}</span>
            <span style={{ color: "#10b981", fontWeight: 600 }}>
              {progress}%
            </span>
          </div>
          <div
            style={{
              height: "4px",
              background: "#1a2035",
              borderRadius: "99px",
              overflow: "hidden",
              marginBottom: "16px",
            }}>
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #10b981, #3b82f6)",
                borderRadius: "99px",
                transition: "width .5s ease",
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <LocaleSwitcher />
          </div>
        </div>
      </aside>
    </>
  );
}
