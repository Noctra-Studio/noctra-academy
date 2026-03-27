"use client";

import { useMemo, useState, useTransition, useEffect } from "react";
import {
  ChevronDown,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  UserRoundCog,
  X,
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

import type { LucideIcon } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";

type NavItem = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
  accentClass: string;
};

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
  isDashboard = false,
  navLinks = [],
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
  isDashboard?: boolean;
  navLinks?: NavItem[];
}) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => createClient(), []);
  
  const [profileOpen, setProfileOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [localDrawerOpen, setLocalDrawerOpen] = useState(false);
  const [isLoggingOut, startLogoutTransition] = useTransition();
  const [hash, setHash] = useState("");

  const initials = getInitials(userName, userEmail);
  const displayName = userName || "Noctra Scholar";

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash || "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const handleLogout = () => {
    startLogoutTransition(async () => {
      await supabase.auth.signOut();
      router.refresh();
    });
  };

  const isLinkActive = (href: string) => {
    const [basePath, anchor] = href.split("#");
    const onBaseRoute = pathname === basePath || pathname.startsWith(`${basePath}/`);
    if (!anchor) return onBaseRoute && hash === "";
    return pathname === basePath && hash === `#${anchor}`;
  };

  const handleMenuClick = () => {
    if (isDashboard) {
      setLocalDrawerOpen(true);
    } else {
      onMenuToggle();
    }
  };

  return (
    <>
      <div className="sticky top-[calc(var(--safe-top)+0.75rem)] z-30 mb-6 md:mb-8 max-w-7xl mx-auto">
        <div className="flex flex-col rounded-[28px] md:rounded-[32px] border border-white/8 bg-[linear-gradient(180deg,rgba(10,10,10,0.86),rgba(12,14,18,0.78))] p-3 md:p-4 shadow-[0_24px_70px_-42px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
          
          {/* TOP ROW: Identity + Actions */}
          <div className="flex items-center justify-between gap-3 px-1 md:px-2">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleMenuClick}
                className="h-11 w-11 rounded-2xl border-white/10 bg-white/[0.04] text-white hover:border-white/16 hover:bg-white/[0.08] md:hidden"
                aria-label={t("dashboard.topbar.openNavigation")}>
                <Menu size={18} />
              </Button>

              {isDashboard && (
                <div className="hidden md:flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[#07110d] font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                  NA
                </div>
              )}

              <div className="min-w-0">
                {!isDashboard && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[var(--color-primary)] hidden md:block">
                    {t("dashboard.topbar.eyebrow")}
                  </p>
                )}
                <div className="flex min-w-0 flex-col gap-0.5 md:flex-row md:items-center md:gap-3">
                  <p className="truncate text-sm font-semibold text-white md:text-base">
                    {displayName}
                  </p>
                  <span className="hidden h-1.5 w-1.5 rounded-full bg-white/20 md:inline-flex" />
                  <p className="truncate text-xs text-[var(--color-text-3)] md:text-sm">
                    {professionalRole || rankTitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <div className="hidden items-center gap-2 md:flex">
                <div className="rounded-full flex items-center gap-3 border border-white/8 bg-white/[0.04] px-4 py-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[var(--color-text-3)]">
                    {t("dashboard.topbar.levelLabel", { count: rankLevel })}
                  </p>
                  <div className="h-4 w-px bg-white/10" />
                  <p className="text-sm font-semibold text-white">{rankTitle}</p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/30 bg-[linear-gradient(135deg,rgba(16,185,129,0.1),rgba(56,189,248,0.05))] px-3 py-1.5 shadow-[0_0_20px_-10px_rgba(16,185,129,0.6)]">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary)]">
                    XP
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {score.toLocaleString()}
                  </span>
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
                    <UserRoundCog size={16} className="mr-2 text-[var(--color-primary)]" />
                    <span>{t("dashboard.topbar.menu.profile")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={(event) => {
                       event.preventDefault();
                       setSecurityOpen(true);
                    }}
                    className="rounded-xl px-3 py-3 text-sm text-white/85 hover:bg-white/[0.06] focus:bg-white/[0.06]">
                    <ShieldCheck size={16} className="mr-2 text-cyan-300" />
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
                    className="rounded-xl px-3 py-3 text-red-400 focus:bg-red-500/10 focus:text-red-300 cursor-pointer">
                    <LogOut size={16} className="mr-2" />
                    <span>{t("nav.logout")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* BOTTOM ROW: Navigation Links (Desktop only, if isDashboard) */}
          {isDashboard && navLinks.length > 0 && (
            <div className="mt-3 hidden md:flex items-center justify-center gap-1.5 pt-3 px-1 border-t border-white/5 overflow-x-auto no-scrollbar">
              {navLinks.map((link) => {
                 const active = isLinkActive(link.href);
                 return (
                   <Link 
                     key={link.href} 
                     href={link.href as any} 
                     className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm transition-all duration-200 whitespace-nowrap ${
                       active 
                         ? "bg-white/10 text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" 
                         : "text-[var(--color-text-2)] hover:bg-white/5 hover:text-white"
                     }`}
                   >
                     <link.icon size={16} className={active ? "text-[var(--color-primary)]" : "opacity-70"} />
                     {t(link.labelKey as any)}
                   </Link>
                 );
              })}
            </div>
          )}

          {/* MOBILE STATS OVERRIDE (Fallback for old layout if not strictly isDashboard) */}
          {!isDashboard && (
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
                  <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-2 py-1">
                    <span className="text-sm font-semibold text-white">
                      {score.toLocaleString()}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-3)]">
                      XP
                    </span>
                  </div>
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
          )}
        </div>
      </div>

      {/* MOBILE DRAWER OVERLAY (Only if isDashboard is true and doing Topbar nav) */}
      {isDashboard && (
        <>
          {localDrawerOpen && (
            <div 
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity md:hidden"
              onClick={() => setLocalDrawerOpen(false)}
            />
          )}
          <div 
            className={`fixed inset-x-0 bottom-0 z-[100] transform transition-transform duration-300 md:hidden bg-[linear-gradient(180deg,rgba(16,18,22,1),rgba(8,10,12,1))] border-t border-white/10 rounded-t-[32px] p-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] shadow-[0_-20px_50px_rgba(0,0,0,0.6)] ${localDrawerOpen ? 'translate-y-0' : 'translate-y-full'}`}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-semibold text-white uppercase tracking-[0.2em]">{t("dashboard.sidebar.sections.quickAccess")}</span>
              <button 
                onClick={() => setLocalDrawerOpen(false)} 
                className="rounded-full bg-white/5 p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={t("dashboard.sidebar.mobile.close")}
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="grid gap-2 overflow-y-auto max-h-[60vh]">
              {navLinks.map((link) => {
                 const active = isLinkActive(link.href);
                 return (
                   <Link 
                     key={link.href} 
                     href={link.href as any}
                     onClick={() => setLocalDrawerOpen(false)}
                     className={`flex flex-col gap-1 rounded-2xl p-4 transition-all ${
                       active 
                         ? "bg-white/10 border border-white/10" 
                         : "bg-black/20 border border-white/5 hover:bg-white/5"
                     }`}
                   >
                     <div className="flex items-center gap-3">
                       <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${active ? 'bg-[var(--color-primary-dim)] text-[var(--color-primary)]' : 'bg-white/5 text-[var(--color-text-2)]'}`}>
                          <link.icon size={18} />
                       </span>
                       <span className={`text-base ${active ? 'text-white font-semibold' : 'text-[var(--color-text-2)] font-medium'}`}>
                         {t(link.labelKey as any)}
                       </span>
                     </div>
                   </Link>
                 );
              })}
            </div>
          </div>
        </>
      )}

      {/* Account Profile Dialog */}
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

      {/* Security Dialog */}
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
