"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";

export default function LogoutButton({
  iconOnly = false,
}: {
  iconOnly?: boolean;
}) {
  const router = useRouter();
  const supabase = createClient();
  const t = useTranslations("nav");

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      aria-label={t("logout")}
      title={iconOnly ? t("logout") : undefined}
      className={[
        "flex items-center rounded-2xl border border-white/8 bg-white/[0.03] text-sm text-[var(--color-text-2)] transition hover:border-white/14 hover:bg-white/[0.06] hover:text-white",
        iconOnly ? "h-11 w-11 justify-center" : "w-full justify-center gap-2 px-4 py-3",
      ].join(" ")}>
      <LogOut size={16} />
      {!iconOnly && <span>{t("logout")}</span>}
    </button>
  );
}
