"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Module } from "@/data/types";
import { useTranslations } from "next-intl";

export default function ModuleCard({
  module,
  accentColor = "#3b82f6",
  children,
}: {
  module: Module;
  accentColor?: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("learn.phase");
  const [isOpen, setIsOpen] = useState(true);

  const moduleStyle: React.CSSProperties = {
    background: "#0f1420",
    border: "1px solid #1e2a42",
    borderRadius: "10px",
    overflow: "hidden",
    transition: "border-color .2s",
    borderColor: isOpen ? accentColor : "#1e2a42",
    marginBottom: "16px",
  };

  return (
    <div style={moduleStyle}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          cursor: "pointer",
          userSelect: "none",
        }}>
        <div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "11px",
              color: "#64748b",
              fontWeight: 600,
              fontFamily: "'JetBrains Mono', monospace",
            }}>
            <span>{t("topics", { count: module.topics.length })}</span>
          </div>
          <div
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#e2e8f0",
              letterSpacing: "-.01em",
            }}>
            {module.title}
          </div>
        </div>

        <ChevronDown
          size={18}
          style={{
            color: "#64748b",
            transition: "transform .25s",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </div>

      {isOpen && (
        <div style={{ padding: "0 18px 18px" }}>
          <div
            style={{
              fontSize: "13px",
              color: "#94a3b8",
              lineHeight: 1.5,
              marginTop: "4px",
            }}>
            {module.overview}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
