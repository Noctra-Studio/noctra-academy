import { Wrench } from "lucide-react";
import { useTranslations } from "next-intl";

export default function MiniProjectCard({
  project,
  locale = "es",
}: {
  project: string;
  locale?: string;
}) {
  const t = useTranslations("learn.topic");

  return (
    <div
      style={{
        background: "#1a2035", // var(--bg4)
        border: "1px solid #253048", // var(--border2)
        borderLeft: "3px solid #10b981", // var(--green)
        borderRadius: "8px",
        padding: "12px 14px",
        marginTop: "16px",
      }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          fontSize: "10.5px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: ".1em",
          color: "#10b981", // var(--green)
          marginBottom: "7px",
          fontFamily: "'JetBrains Mono', monospace",
        }}>
        <Wrench size={12} strokeWidth={2.5} />
        <span>{t("miniproject")}</span>
      </div>

      <div
        style={{
          fontSize: "12.5px",
          color: "#94a3b8",
          lineHeight: 1.65,
        }}>
        {project}
      </div>
    </div>
  );
}
