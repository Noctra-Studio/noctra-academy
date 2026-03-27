"use client";

import { useState, useTransition } from "react";
import {
  ExternalLink,
  Video,
  FileText,
  Globe,
  Book,
  PenTool,
  Linkedin,
  Wrench,
  Loader2,
} from "lucide-react";
import { Topic, Resource } from "@/data/types";
import ResourcePills from "./ResourcePills";
import MiniProjectCard from "./MiniProjectCard";
import { toggleTopicProgress } from "@/lib/actions/progress";
import { useTranslations } from "next-intl";

export default function TopicCard({
  topic,
  isCompleted: initialCompleted = false,
  locale = "es",
  accentColor = "#3b82f6",
}: {
  topic: Topic;
  isCompleted?: boolean;
  locale?: string;
  accentColor?: string;
}) {
  const t = useTranslations("learn.topic");
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [isCompleted, setIsCompleted] = useState(initialCompleted);

  const handleToggle = (val: boolean) => {
    setIsCompleted(val);
    startTransition(async () => {
      try {
        await toggleTopicProgress(topic.id, val);
      } catch (e) {
        setIsCompleted(!val); // Rollback
        console.error(e);
      }
    });
  };

  const cardStyle: React.CSSProperties = {
    background: "#141928",
    border: "1px solid #1e2a42",
    borderRadius: "8px",
    overflow: "hidden",
    transition: "border-color .2s",
    borderColor: isOpen ? "#253048" : "#1e2a42",
  };

  const uncheckedStyle: React.CSSProperties = {
    width: "20px",
    height: "20px",
    border: "1.5px solid #253048",
    borderRadius: "5px",
    background: "#1a2035",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "transparent",
    transition: "all .2s",
  };

  const checkedStyle: React.CSSProperties = {
    ...uncheckedStyle,
    background: "#10b981",
    borderColor: "#10b981",
    color: "#fff",
  };

  return (
    <div style={cardStyle}>
      <header
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "10px 14px",
          cursor: "pointer",
          userSelect: "none",
        }}>
        <label
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            cursor: "pointer",
          }}>
          <input
            type="checkbox"
            style={{ display: "none" }}
            disabled={isPending}
            checked={isCompleted}
            onChange={(e) => handleToggle(e.target.checked)}
          />
          <span style={isCompleted ? checkedStyle : uncheckedStyle}>
            {isCompleted && (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </span>
        </label>

        <span
          style={{
            fontSize: "13px",
            fontWeight: 500,
            color: isCompleted ? "#64748b" : "#e2e8f0",
            textDecoration: isCompleted ? "line-through" : "none",
            flex: 1,
            transition: "color .2s",
            opacity: isPending ? 0.6 : 1,
          }}>
          {topic.title}
        </span>
      </header>

      {isOpen && (
        <div style={{ padding: "4px 14px 14px 46px" }}>
          <div
            style={{
              background: `color-mix(in srgb, ${accentColor} 3%, transparent)`,
              border: `1px solid color-mix(in srgb, ${accentColor} 10%, transparent)`,
              borderRadius: "12px",
              padding: "24px",
              marginTop: "16px",
            }}>
            {topic.explanation}
          </div>

          <div
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: ".05em",
              marginRight: "12px",
              color: "var(--accent)",
            }}>
            {t(`difficulty.${topic.difficulty}`)}
          </div>

          {topic.miniproject && (
            <div>
              <h4
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  color: "#64748b",
                  marginBottom: "12px",
                  letterSpacing: ".1em",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                {t("miniproject")}
              </h4>
              <MiniProjectCard project={topic.miniproject} locale={locale} />
            </div>
          )}

          {topic.analogy && (
            <div
              style={{
                fontSize: "13px",
                color: "#e2e8f0",
                fontStyle: "italic",
                background: "#1a2035",
                padding: "10px 12px",
                borderRadius: "6px",
                borderLeft: `2px solid ${accentColor}`,
                marginBottom: "16px",
              }}>
              💡 {topic.analogy}
            </div>
          )}

          <ResourcePills resources={topic.resources} />
        </div>
      )}
    </div>
  );
}
