"use client";

import { useMemo, useState, useTransition } from "react";
import {
  ChevronDown,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  UserRoundCog,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { POINTS_PER_LEVEL, type RankTheme } from "@/lib/progression";
import { createClient } from "@/lib/supabase/client";
import AccountSettingsPanel from "./AccountSettingsPanel";

function getInitials(name?: string | null, email?: string | null) {
  if (name?.trim()) {
    const parts = name.split(" ").filter(Boolean).slice(0, 2);
    return parts.map((part) => part[0]?.toUpperCase() ?? "").join("") || "NS";
  }

  return email?.[0]?.toUpperCase() ?? "N";
}

export default function DashboardTopbar({
  userName,
  userEmail,
  avatarUrl,
  professionalRole,
  rankTheme,
  rankTitle,
  nextRankTitle,
  rankLevel,
  score,
  pointsToNextLevel,
  onMenuToggle,
}: {
  userName?: string | null;
  userEmail?: string | null;
  avatarUrl?: string | null;
  professionalRole?: string | null;
  rankTheme: RankTheme;
  rankTitle: string;
  nextRankTitle: string;
  rankLevel: number;
  score: number;
  pointsToNextLevel: number;
  onMenuToggle: () => void;
}) {
  const t = useTranslations();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [profileOpen, setProfileOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [isLoggingOut, startLogoutTransition] = useTransition();

  const initials = getInitials(userName, userEmail);
  const displayName = userName || "Noctra Scholar";

  const handleLogout = () => {
    startLogoutTransition(async () => {
      await supabase.auth.signOut();
      router.refresh();
    });
  };

  return (
    <>
      <div className="sticky top-[calc(var(--safe-top)+0.75rem)] z-30 mb-6 md:mb-8">
        <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(10,10,10,0.86),rgba(12,14,18,0.78))] px-4 py-3 shadow-[0_24px_70px_-42px_rgba(0,0,0,0.95)] backdrop-blur-2xl md:px-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onMenuToggle}
                className="h-11 w-11 rounded-2xl border-white/10 bg-white/[0.04] text-white hover:border-white/16 hover:bg-white/[0.08] md:hidden"
                aria-label={t("dashboard.topbar.openNavigation")}>
                <Menu size={18} />
              </Button>

              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[var(--color-primary)]">
                  {t("dashboard.topbar.eyebrow")}
                </p>
                <div className="mt-1 flex min-w-0 flex-col gap-1 md:flex-row md:items-center md:gap-3">
                  <p className="truncate text-sm font-semibold text-white md:text-base">
                    {displayName}
                  </p>
                  <span className="hidden h-1.5 w-1.5 rounded-full bg-white/20 md:inline-flex" />
                  <p className="truncate text-xs text-[var(--color-text-3)]">
                    {professionalRole || rankTitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <div className="hidden items-center gap-2 md:flex">
                <div className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-3)]">
                    {t("dashboard.topbar.levelLabel", { count: rankLevel })}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{rankTitle}</p>
                </div>

                <div className="rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] px-3 py-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-primary)]">
                    {t("dashboard.topbar.scoreLabel")}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {score.toLocaleString()} XP
                  </p>
                </div>
              </div>

              <div className="hidden md:block">
                <LocaleSwitcher />
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-1.5 text-white transition hover:border-white/16 hover:bg-white/[0.08]"
                    aria-label={t("dashboard.topbar.openUserMenu")}>
                    <Avatar className="h-10 w-10 border border-white/10">
                      <AvatarImage src={avatarUrl || undefined} alt={displayName} />
                      <AvatarFallback className="bg-[linear-gradient(135deg,rgba(16,185,129,0.22),rgba(56,189,248,0.12))] text-xs font-bold text-white">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <ChevronDown
                      size={16}
                      className="mr-1 hidden text-white/70 md:block"
                    />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={10}
                  className="w-64 rounded-2xl border-white/10 bg-[#0b0d10]/95 p-2 backdrop-blur-2xl">
                  <DropdownMenuLabel className="rounded-xl px-3 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-white/10">
                        <AvatarImage src={avatarUrl || undefined} alt={displayName} />
                        <AvatarFallback className="bg-[linear-gradient(135deg,rgba(16,185,129,0.22),rgba(56,189,248,0.12))] text-xs font-bold text-white">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {displayName}
                        </p>
                        <p className="truncate text-xs text-[var(--color-text-3)]">
                          {userEmail}
                        </p>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/8" />
                  <DropdownMenuItem
                    onSelect={(event) => {
                      event.preventDefault();
                      setProfileOpen(true);
                    }}
                    className="rounded-xl px-3 py-3 text-sm text-white/85 hover:bg-white/[0.06] focus:bg-white/[0.06]">
                    <UserRoundCog size={16} className="text-[var(--color-primary)]" />
                    <span>{t("dashboard.topbar.menu.profile")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={(event) => {
                      event.preventDefault();
                      setSecurityOpen(true);
                    }}
                    className="rounded-xl px-3 py-3 text-sm text-white/85 hover:bg-white/[0.06] focus:bg-white/[0.06]">
                    <ShieldCheck size={16} className="text-cyan-300" />
                    <span>{t("dashboard.topbar.menu.security")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/8" />
                  <DropdownMenuItem
                    onSelect={(event) => {
                      event.preventDefault();
                      handleLogout();
                    }}
                    disabled={isLoggingOut}
                    variant="destructive"
                    className="rounded-xl px-3 py-3">
                    <LogOut size={16} />
                    <span>{t("nav.logout")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="mt-3 grid gap-2 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[20px] border border-white/8 bg-white/[0.04] px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-3)]">
                  {t("dashboard.topbar.levelLabel", { count: rankLevel })}
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-white">
                  {rankTitle}
                </p>
              </div>
              <div className="rounded-[20px] border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-primary)]">
                  {t("dashboard.topbar.scoreLabel")}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {score.toLocaleString()} XP
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-[20px] border border-white/8 bg-white/[0.03] px-3 py-2.5">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-2)]">
                <Sparkles size={15} className="text-[var(--color-primary)]" />
                <span>{t("dashboard.topbar.nextRank")}</span>
              </div>
              <span className="text-sm font-semibold text-white">
                {nextRankTitle} · {pointsToNextLevel} XP
              </span>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="max-h-[86vh] max-w-[min(960px,calc(100%-1rem))] overflow-hidden rounded-[30px] border-white/10 bg-[linear-gradient(180deg,rgba(8,9,11,0.96),rgba(10,12,15,0.94))] p-0 shadow-[0_40px_120px_-48px_rgba(0,0,0,0.95)] sm:max-w-[960px]">
          <div className="max-h-[86vh] overflow-y-auto p-6 md:p-8">
            <DialogHeader className="border-b border-white/8 pb-5 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[var(--color-primary)]">
                {t("dashboard.topbar.profileEyebrow")}
              </p>
              <DialogTitle className="text-3xl font-black tracking-[-0.05em] text-white">
                {t("dashboard.topbar.profileModalTitle")}
              </DialogTitle>
              <DialogDescription className="max-w-2xl text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.topbar.profileModalDescription")}
              </DialogDescription>
            </DialogHeader>

            <div className="pt-6">
              <AccountSettingsPanel
                fullName={userName || ""}
                professionalRole={professionalRole || ""}
                avatarUrl={avatarUrl || ""}
                rankTheme={rankTheme}
                currentRank={rankTitle}
                nextRank={nextRankTitle}
                currentScore={score}
                pointsPerLevel={POINTS_PER_LEVEL}
                pointsToNextLevel={pointsToNextLevel}
                includeProfile
                includeSecurity={false}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={securityOpen} onOpenChange={setSecurityOpen}>
        <DialogContent className="max-h-[86vh] max-w-[min(1080px,calc(100%-1rem))] overflow-hidden rounded-[30px] border-white/10 bg-[linear-gradient(180deg,rgba(8,9,11,0.96),rgba(10,12,15,0.94))] p-0 shadow-[0_40px_120px_-48px_rgba(0,0,0,0.95)] sm:max-w-[1080px]">
          <div className="max-h-[86vh] overflow-y-auto p-6 md:p-8">
            <DialogHeader className="border-b border-white/8 pb-5 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[var(--color-primary)]">
                {t("dashboard.topbar.securityEyebrow")}
              </p>
              <DialogTitle className="text-3xl font-black tracking-[-0.05em] text-white">
                {t("dashboard.topbar.securityModalTitle")}
              </DialogTitle>
              <DialogDescription className="max-w-2xl text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.topbar.securityModalDescription")}
              </DialogDescription>
            </DialogHeader>

            <div className="pt-6">
              <AccountSettingsPanel
                fullName={userName || ""}
                professionalRole={professionalRole || ""}
                avatarUrl={avatarUrl || ""}
                rankTheme={rankTheme}
                currentRank={rankTitle}
                nextRank={nextRankTitle}
                currentScore={score}
                pointsPerLevel={POINTS_PER_LEVEL}
                pointsToNextLevel={pointsToNextLevel}
                includeProfile={false}
                includeSecurity
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
