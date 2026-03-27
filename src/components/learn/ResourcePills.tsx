"use client";

import {
  ExternalLink,
  Video,
  FileText,
  Globe,
  Book,
  PenTool,
  Linkedin,
} from "lucide-react";
import { Resource } from "@/data/types";
import { useTranslations } from "next-intl";

const pillStyles: Record<string, any> = {
  docs: {
    background: "#1e2a4a",
    color: "#60a5fa",
    border: "1px solid #1e3a6e",
  },
  coursera: {
    background: "#1a2a1a",
    color: "#4ade80",
    border: "1px solid #1a4422",
  },
  linkedin: {
    background: "#1a2030",
    color: "#38bdf8",
    border: "1px solid #1a3050",
  },
  article: {
    background: "#2a1e14",
    color: "#fb923c",
    border: "1px solid #4a2e14",
  },
  youtube: {
    background: "#2a1414",
    color: "#f87171",
    border: "1px solid #4a1414",
  },
  book: {
    background: "#2a2014",
    color: "#fbbf24",
    border: "1px solid #4a3814",
  },
  tool: {
    background: "#1a1a2e",
    color: "#a78bfa",
    border: "1px solid #2e1a4e",
  },
};

export default function ResourcePills({
  resources,
  locale = "es",
}: {
  resources: Resource[];
  locale?: string;
}) {
  const t = useTranslations("learn.topic.resourceBadges");

  const getIcon = (type: string) => {
    // This function body was not provided in the instruction, so it remains empty.
    // If icons are needed, they would be implemented here based on the 'type'.
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        marginTop: "12px",
      }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {resources.map((res, idx) => {
          const style = pillStyles[res.type] || pillStyles.article;

          return (
            <a
              key={idx}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "5px 10px",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "11.5px",
                fontWeight: 500,
                transition: "all .15s",
                whiteSpace: "nowrap",
                maxWidth: "100%",
                overflow: "hidden",
                textOverflow: "ellipsis",
                background: style.background,
                color: style.color,
                border: style.border,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.filter = "brightness(1.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.filter = "brightness(1)";
              }}>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "#3b82f6",
                  background: "rgba(59, 130, 246, 0.1)",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  letterSpacing: "0.05em",
                }}>
                {t(res.type)}
              </span>
              {res.free && (
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    color: "#10b981",
                    background: "rgba(16, 185, 129, 0.1)",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    letterSpacing: "0.05em",
                  }}>
                  {t("free")}
                </span>
              )}
              <span className="truncate">{res.label}</span>
              <ExternalLink size={10} style={{ flexShrink: 0, opacity: 0.7 }} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
