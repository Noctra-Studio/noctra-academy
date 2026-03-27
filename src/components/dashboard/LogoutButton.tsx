"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";

export default function LogoutButton() {
  const router = useRouter();
  const supabase = createClient();
  const t = useTranslations("nav");

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 10px",
        width: "100%",
        background: "transparent",
        border: "none",
        borderRadius: "6px",
        color: "var(--text3)",
        fontSize: "11px",
        cursor: "pointer",
        transition: "all .15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--bg4)";
        e.currentTarget.style.color = "var(--text2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--text3)";
      }}>
      <LogOut size={14} />
      <span>{t("logout")}</span>
    </button>
  );
}
