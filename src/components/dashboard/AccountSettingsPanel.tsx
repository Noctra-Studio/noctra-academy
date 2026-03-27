"use client";

import { useEffect, useState, useTransition } from "react";
import { KeyRound, ShieldCheck, UserRoundCog } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { updateProfileSettings } from "@/lib/actions/profile";
import type { RankTheme } from "@/lib/progression";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import RankThemeSettings from "./RankThemeSettings";

type TotpFactor = {
  id: string;
  status: "verified" | "unverified";
};

export default function AccountSettingsPanel({
  fullName,
  professionalRole,
  avatarUrl,
  rankTheme,
  currentRank,
  nextRank,
  currentScore,
  pointsPerLevel,
  pointsToNextLevel,
  includeProfile = true,
  includeSecurity = true,
}: {
  fullName: string;
  professionalRole: string;
  avatarUrl?: string | null;
  rankTheme: RankTheme;
  currentRank: string;
  nextRank: string;
  currentScore: number;
  pointsPerLevel: number;
  pointsToNextLevel: number;
  includeProfile?: boolean;
  includeSecurity?: boolean;
}) {
  const t = useTranslations("dashboard.accountActions");
  const router = useRouter();
  const supabase = createClient();

  const [profileName, setProfileName] = useState(fullName);
  const [profileRole, setProfileRole] = useState(professionalRole);
  const [profileAvatar, setProfileAvatar] = useState(avatarUrl || "");
  const [profileFeedback, setProfileFeedback] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordFeedback, setPasswordFeedback] = useState<string | null>(null);
  const [mfaFeedback, setMfaFeedback] = useState<string | null>(null);
  const [mfaQr, setMfaQr] = useState<string | null>(null);
  const [mfaSecret, setMfaSecret] = useState<string | null>(null);
  const [mfaCode, setMfaCode] = useState("");
  const [factorId, setFactorId] = useState<string | null>(null);
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [isPendingProfile, startProfileTransition] = useTransition();
  const [isPendingPassword, startPasswordTransition] = useTransition();
  const [isPendingMfa, startMfaTransition] = useTransition();

  useEffect(() => {
    const loadFactors = async () => {
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (error) return;
      const verifiedFactor = data?.totp?.[0] as TotpFactor | undefined;
      if (verifiedFactor) {
        setMfaEnabled(verifiedFactor.status === "verified");
        if (verifiedFactor.status === "verified") {
          setFactorId(verifiedFactor.id);
        }
      }
    };

    void loadFactors();
  }, [supabase]);

  const handleProfileSave = () => {
    setProfileFeedback(null);
    startProfileTransition(async () => {
      const result = await updateProfileSettings({
        fullName: profileName,
        professionalRole: profileRole,
        avatarUrl: profileAvatar,
      });

      setProfileFeedback(
        result.ok ? t("profile.saved") : result.error || t("errors.generic"),
      );

      if (result.ok) {
        router.refresh();
      }
    });
  };

  const handlePasswordSave = () => {
    setPasswordFeedback(null);

    if (password.length < 8) {
      setPasswordFeedback(t("password.minLength"));
      return;
    }

    if (password !== passwordConfirm) {
      setPasswordFeedback(t("password.mismatch"));
      return;
    }

    startPasswordTransition(async () => {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        setPasswordFeedback(error.message);
        return;
      }

      setPassword("");
      setPasswordConfirm("");
      setPasswordFeedback(t("password.saved"));
    });
  };

  const handleStart2FA = () => {
    setMfaFeedback(null);
    startMfaTransition(async () => {
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        issuer: "Noctra Academy",
        friendlyName: "Noctra Authenticator",
      });

      if (error || !data || data.type !== "totp") {
        setMfaFeedback(error?.message || t("errors.generic"));
        return;
      }

      setFactorId(data.id);
      setMfaQr(data.totp.qr_code);
      setMfaSecret(data.totp.secret);
      setMfaFeedback(t("mfa.scanReady"));
    });
  };

  const handleVerify2FA = () => {
    setMfaFeedback(null);

    if (!factorId || !mfaCode.trim()) {
      setMfaFeedback(t("mfa.codeRequired"));
      return;
    }

    startMfaTransition(async () => {
      const { error } = await supabase.auth.mfa.challengeAndVerify({
        factorId,
        code: mfaCode.trim(),
      });

      if (error) {
        setMfaFeedback(error.message);
        return;
      }

      setMfaEnabled(true);
      setMfaCode("");
      setMfaFeedback(t("mfa.verified"));
      router.refresh();
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4">
        {includeProfile && (
          <article
            id="account-profile"
            className="rounded-[24px] border border-white/8 bg-black/20 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                <UserRoundCog size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">
                    {t("profile.title")}
                  </h3>
                  <span className="rounded-full border border-white/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-3)]">
                    {t("profile.status")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                  {t("profile.description")}
                </p>
                <div className="mt-4 grid gap-4">
                  <Field label={t("profile.nameLabel")}>
                    <Input
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                    />
                  </Field>
                  <Field label={t("profile.roleLabel")}>
                    <Input
                      value={profileRole}
                      onChange={(e) => setProfileRole(e.target.value)}
                    />
                  </Field>
                  <Field label={t("profile.avatarLabel")}>
                    <Input
                      value={profileAvatar}
                      onChange={(e) => setProfileAvatar(e.target.value)}
                      placeholder="https://..."
                    />
                  </Field>
                  {profileFeedback && (
                    <p className="text-sm text-[var(--color-primary)]">
                      {profileFeedback}
                    </p>
                  )}
                  <Button
                    onClick={handleProfileSave}
                    loading={isPendingProfile}
                    className="w-fit rounded-2xl">
                    {t("profile.save")}
                  </Button>
                </div>
              </div>
            </div>
          </article>
        )}

        {includeSecurity && (
          <>
            <article
              id="account-password"
              className="rounded-[24px] border border-white/8 bg-black/20 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                  <KeyRound size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      {t("password.title")}
                    </h3>
                    <span className="rounded-full border border-white/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-3)]">
                      {t("password.status")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                    {t("password.description")}
                  </p>
                  <div className="mt-4 grid gap-4">
                    <Field label={t("password.newPasswordLabel")}>
                      <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </Field>
                    <Field label={t("password.confirmPasswordLabel")}>
                      <Input
                        type="password"
                        value={passwordConfirm}
                        onChange={(e) => setPasswordConfirm(e.target.value)}
                      />
                    </Field>
                    {passwordFeedback && (
                      <p className="text-sm text-[var(--color-primary)]">
                        {passwordFeedback}
                      </p>
                    )}
                    <Button
                      onClick={handlePasswordSave}
                      loading={isPendingPassword}
                      className="w-fit rounded-2xl">
                      {t("password.save")}
                    </Button>
                  </div>
                </div>
              </div>
            </article>

            <article
              id="account-2fa"
              className="rounded-[24px] border border-white/8 bg-black/20 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                  <ShieldCheck size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      {t("mfa.title")}
                    </h3>
                    <span className="rounded-full border border-white/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-3)]">
                      {mfaEnabled ? t("mfa.enabled") : t("mfa.disabled")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                    {t("mfa.description")}
                  </p>
                  <div className="mt-4 grid gap-4">
                    {!mfaQr && !mfaEnabled && (
                      <Button
                        onClick={handleStart2FA}
                        loading={isPendingMfa}
                        className="w-fit rounded-2xl">
                        {t("mfa.start")}
                      </Button>
                    )}

                    {mfaQr && (
                      <div className="grid gap-4 rounded-[22px] border border-white/8 bg-black/25 p-4">
                        <img
                          src={mfaQr}
                          alt="TOTP QR"
                          className="h-44 w-44 rounded-2xl bg-white p-3"
                        />
                        {mfaSecret && (
                          <p className="text-xs text-[var(--color-text-2)]">
                            {t("mfa.secretLabel")}:{" "}
                            <span className="font-mono text-white">{mfaSecret}</span>
                          </p>
                        )}
                        <Field label={t("mfa.codeLabel")}>
                          <Input
                            value={mfaCode}
                            onChange={(e) => setMfaCode(e.target.value)}
                            placeholder="123456"
                          />
                        </Field>
                        <Button
                          onClick={handleVerify2FA}
                          loading={isPendingMfa}
                          className="w-fit rounded-2xl">
                          {t("mfa.verify")}
                        </Button>
                      </div>
                    )}

                    {mfaEnabled && !mfaQr && (
                      <div className="rounded-[22px] border border-emerald-400/15 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                        {t("mfa.enabledDescription")}
                      </div>
                    )}

                    {mfaFeedback && (
                      <p className="text-sm text-[var(--color-primary)]">
                        {mfaFeedback}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>

            <div id="account-rank-theme">
              <RankThemeSettings
                currentTheme={rankTheme}
                currentRank={currentRank}
                nextRank={nextRank}
                currentScore={currentScore}
                pointsPerLevel={pointsPerLevel}
                pointsToNextLevel={pointsToNextLevel}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm text-[var(--color-text-2)]">{label}</span>
      {children}
    </label>
  );
}
