"use client";

import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";

export default function LoginForm() {
  const t = useTranslations("auth.login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(t("errors.invalidCredentials"));
        return;
      }

      router.refresh();
      router.push("/dashboard");
    });
  };

  return (
    <form onSubmit={handleLogin} className="w-full">
      <div className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="ml-1 text-[12px] font-medium text-[var(--color-text-3)]"
          >
            {t("emailLabel")}
          </label>
          <div className="relative group">
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder={t("emailPlaceholder")}
              className="w-full rounded-2xl border border-white/10 bg-[rgba(8,9,11,0.72)] px-4 py-4 text-[13px] text-white outline-none transition-all duration-300 placeholder:text-white/28 hover:border-white/16 focus:border-white/20 focus:bg-[rgba(12,13,15,0.92)]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="ml-1 text-[12px] font-medium text-[var(--color-text-3)]"
          >
            {t("passwordLabel")}
          </label>
          <div className="relative group">
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder={t("passwordPlaceholder")}
              className="w-full rounded-2xl border border-white/10 bg-[rgba(8,9,11,0.72)] px-4 py-4 text-[13px] tracking-[0.2em] text-white outline-none transition-all duration-300 placeholder:text-white/28 hover:border-white/16 focus:border-white/20 focus:bg-[rgba(12,13,15,0.92)]"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2.5 text-[12px] text-red-300/90 backdrop-blur-sm animate-in fade-in slide-in-from-top-1">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="group mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition duration-300 hover:bg-neutral-200 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="animate-spin text-black/70" size={16} />
            <span className="text-black/85">{t("loadingButton")}</span>
          </>
        ) : (
          <span>{t("submitButton")}</span>
        )}
      </button>
    </form>
  );
}
