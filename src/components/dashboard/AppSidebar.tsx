"use client";

import { useEffect, useMemo, useState } from "react";
import { Link, usePathname } from "@/i18n/routing";
import type { RankTheme } from "@/lib/progression";
import DashboardTopbar from "./DashboardTopbar";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Goal,
  LayoutDashboard,
  Route,
  Sparkles,
  Target,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

const EXPANDED_W = 288;
const COLLAPSED_W = 92;

type NavItem = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
  accentClass: string;
};

function getInitials(name?: string | null) {
  if (!name) return "NS";
  const parts = name.split(" ").filter(Boolean).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("") || "NS";
}

export default function AppSidebar({
  children,
  completedCount = 0,
  totalCount = 1,
  userName,
  userEmail,
  avatarUrl,
  professionalRole,
  experienceLevel,
  rankTheme,
  rankTitle,
  rankLevel,
  nextRankTitle,
  score,
  pointsToNextLevel,
  continueHref,
  continuePathTitle,
  continuePhaseTitle,
  continueTopicTitle,
  weeklyHours,
  weeklyTargetTopics,
  upcomingDeadlineLabel,
  remainingTopics,
  activePathProgress,
}: {
  children: React.ReactNode;
  completedCount?: number;
  totalCount?: number;
  userName?: string | null;
  userEmail?: string | null;
  avatarUrl?: string | null;
  professionalRole?: string | null;
  experienceLevel?: "beginner" | "intermediate" | "advanced" | null;
  rankTheme: RankTheme;
  rankTitle: string;
  rankLevel: number;
  nextRankTitle: string;
  score: number;
  pointsToNextLevel: number;
  continueHref: string;
  continuePathTitle: string;
  continuePhaseTitle: string;
  continueTopicTitle: string;
  weeklyHours: number;
  weeklyTargetTopics: number;
  upcomingDeadlineLabel: string;
  remainingTopics: number;
  activePathProgress: number;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hash, setHash] = useState("");

  const isDashboardRoute = pathname === "/dashboard";
  const sidebarW = isDashboardRoute ? 0 : (collapsed ? COLLAPSED_W : EXPANDED_W);
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash || "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  const studyLinks = useMemo<NavItem[]>(
    () => [
      {
        href: "/dashboard",
        labelKey: "dashboard.sidebar.links.dashboard",
        icon: LayoutDashboard,
        accentClass: "from-emerald-400/30 to-cyan-400/10",
      },
      {
        href: "/dashboard#practice",
        labelKey: "dashboard.sidebar.links.practice",
        icon: Sparkles,
        accentClass: "from-cyan-400/30 to-sky-400/10",
      },
      {
        href: "/dashboard#progress",
        labelKey: "dashboard.sidebar.links.progress",
        icon: TrendingUp,
        accentClass: "from-violet-400/30 to-fuchsia-400/10",
      },
      {
        href: "/dashboard#goals",
        labelKey: "dashboard.sidebar.links.goals",
        icon: Goal,
        accentClass: "from-emerald-400/30 to-lime-400/10",
      },
      {
        href: "/dashboard#deadlines",
        labelKey: "dashboard.sidebar.links.deadlines",
        icon: CalendarClock,
        accentClass: "from-amber-400/30 to-orange-400/10",
      },
      {
        href: "/dashboard#paths",
        labelKey: "dashboard.sidebar.links.paths",
        icon: Route,
        accentClass: "from-indigo-400/30 to-blue-400/10",
      },
    ],
    [],
  );

  const quickAccessLinks = useMemo<NavItem[]>(
    () => [
      studyLinks[1],
      studyLinks[2],
      studyLinks[4],
      studyLinks[5],
    ],
    [studyLinks],
  );

  const mobilePrimaryLinks = useMemo<NavItem[]>(
    () => [
      studyLinks[0],
      studyLinks[1],
      studyLinks[2],
      studyLinks[4],
      studyLinks[5],
    ],
    [studyLinks],
  );

  const isLinkActive = (href: string) => {
    const [basePath, anchor] = href.split("#");
    const onBaseRoute =
      pathname === basePath || pathname.startsWith(`${basePath}/`);

    if (!anchor) {
      return onBaseRoute && hash === "";
    }

    return pathname === basePath && hash === `#${anchor}`;
  };



  const initials = getInitials(userName);
  const levelLabel = experienceLevel
    ? t(`dashboard.banner.rank.${experienceLevel}`)
    : t("dashboard.banner.rank.beginner");

  return (
    <div
      className="relative flex min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.06),transparent_18%),radial-gradient(circle_at_85%_10%,rgba(59,130,246,0.09),transparent_24%),linear-gradient(180deg,#050505_0%,#07090d_100%)]"
      style={{ ["--sidebar-width" as string]: `${sidebarW}px` }}>
      {mobileOpen && !isDashboardRoute && (
        <button
          type="button"
          aria-label={t("dashboard.sidebar.mobile.close")}
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {!isDashboardRoute && (
        <aside
          className={[
          "fixed z-50 flex flex-col bg-[linear-gradient(180deg,rgba(8,8,8,0.94)_0%,rgba(8,9,12,0.92)_100%)] backdrop-blur-2xl transition-transform duration-300",
          "inset-x-0 bottom-0 top-auto h-[min(82dvh,780px)] rounded-t-[32px] border-t border-white/10 md:inset-x-auto md:inset-y-0 md:left-0 md:top-0 md:h-auto md:w-[var(--sidebar-width)] md:rounded-none md:border-r md:border-t-0 md:border-white/6",
          mobileOpen ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-0",
        ].join(" ")}>
        <div className="border-b border-white/6 px-4 pb-5 pt-5 md:px-5">
          <div className="flex items-start justify-between gap-3">
            <Link href="/dashboard" className="min-w-0 no-underline">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[var(--color-primary)]">
                Noctra Academy
              </p>
              {!collapsed && (
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-[linear-gradient(135deg,rgba(16,185,129,0.18),rgba(56,189,248,0.08))] text-sm font-bold text-white shadow-[0_10px_30px_-20px_rgba(16,185,129,0.75)]">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {userName || "Noctra Scholar"}
                    </p>
                    <p className="truncate text-xs text-[var(--color-text-3)]">
                      {userEmail || levelLabel}
                    </p>
                  </div>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCollapsed((current) => !current)}
              title={t("nav.compact")}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[var(--color-text-2)] transition hover:border-white/16 hover:bg-white/[0.08] hover:text-white md:flex">
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t("dashboard.sidebar.mobile.close")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white md:hidden">
              <X size={16} />
            </button>
          </div>

          {!collapsed && (
            <div className="mt-5 rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                    {t("dashboard.sidebar.studentCard.title")}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {t("dashboard.sidebar.studentCard.rankLevel", {
                      count: rankLevel,
                    })}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-2)]">{rankTitle}</p>
                </div>
                <div className="rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary-dim)] px-3 py-1 text-[11px] font-semibold text-[var(--color-primary)]">
                  {progressPercent}%
                </div>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-primary),#38bdf8)] shadow-[0_0_24px_rgba(16,185,129,0.35)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-[var(--color-text-3)]">
                  {t("dashboard.sidebar.studentCard.completed")}
                </span>
                <span className="font-mono text-white">
                  {completedCount}/{totalCount}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-amber-400/15 bg-amber-400/10 px-3 py-2 text-xs text-amber-200/90">
                <Flame size={14} className="text-amber-300" />
                <span>{t("dashboard.sidebar.studentCard.momentum")}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-3 py-5 md:px-4">
          {!collapsed && (
            <div className="space-y-3 rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(16,185,129,0.08),rgba(255,255,255,0.02))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)]">
                    {t("dashboard.sidebar.utility.eyebrow")}
                  </p>
                  <h3 className="mt-2 text-base font-semibold leading-tight text-white">
                    {continuePathTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[var(--color-text-2)]">
                    {continuePhaseTitle}
                  </p>
                </div>
                <div className="rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] px-3 py-1 text-[11px] font-semibold text-[var(--color-primary)]">
                  {activePathProgress}%
                </div>
              </div>

              <div className="rounded-[22px] border border-white/8 bg-black/25 p-3.5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                  {t("dashboard.sidebar.utility.continueLabel")}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white">
                  {continueTopicTitle}
                </p>
                <Link
                  href={continueHref as any}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--color-primary)]/25 bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-[#07110d] transition hover:bg-[var(--color-primary-hover)]">
                  <span>{t("dashboard.sidebar.utility.continueCta")}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="grid gap-2">
                <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
                  <div className="flex items-center gap-2 text-[var(--color-text-2)]">
                    <Sparkles size={14} className="text-cyan-300" />
                    <span className="text-xs">{t("dashboard.sidebar.utility.weeklyTarget")}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">
                    {t("dashboard.sidebar.utility.weeklyTargetValue", {
                      count: weeklyTargetTopics,
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
                  <div className="flex items-center gap-2 text-[var(--color-text-2)]">
                    <CalendarClock size={14} className="text-amber-300" />
                    <span className="text-xs">{t("dashboard.sidebar.utility.deadline")}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">
                    {upcomingDeadlineLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
                  <div className="flex items-center gap-2 text-[var(--color-text-2)]">
                    <CheckCircle2 size={14} className="text-emerald-300" />
                    <span className="text-xs">{t("dashboard.sidebar.utility.remaining")}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">
                    {t("dashboard.sidebar.utility.remainingValue", {
                      count: remainingTopics,
                    })}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={"/dashboard#practice" as any}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 text-center text-xs font-medium text-[var(--color-text-2)] transition hover:bg-white/[0.06] hover:text-white">
                  {t("dashboard.sidebar.utility.practiceShortcut")}
                </Link>
                <Link
                  href={"/dashboard#deadlines" as any}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 text-center text-xs font-medium text-[var(--color-text-2)] transition hover:bg-white/[0.06] hover:text-white">
                  {t("dashboard.sidebar.utility.deadlinesShortcut")}
                </Link>
              </div>

              <p className="text-[11px] leading-5 text-[var(--color-text-3)]">
                {t("dashboard.sidebar.utility.cadence", { count: weeklyHours })}
              </p>
            </div>
          )}

          {!collapsed && (
            <div className="space-y-3 rounded-[28px] border border-white/8 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                  {t("dashboard.sidebar.sections.quickAccess")}
                </p>
                <Target size={14} className="text-[var(--color-primary)]" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {quickAccessLinks.map((item) => {
                  const active = isLinkActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href as any}
                      className={[
                        "group relative overflow-hidden rounded-2xl border p-3 transition",
                        active
                          ? "border-white/12 bg-white/[0.07] text-white"
                          : "border-white/8 bg-black/20 text-[var(--color-text-2)] hover:border-white/12 hover:bg-white/[0.05] hover:text-white",
                      ].join(" ")}>
                      <span
                        className={`absolute inset-0 bg-gradient-to-br ${item.accentClass} opacity-0 transition-opacity duration-300 ${active ? "opacity-100" : "group-hover:opacity-100"}`}
                      />
                      <div className="relative z-10 flex flex-col gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                          <item.icon size={16} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">
                            {t(item.labelKey as any)}
                          </p>
                          <p className="mt-1 text-[11px] leading-5 text-[var(--color-text-3)]">
                            {t(`${item.labelKey}Hint` as any)}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

        </div>
        </aside>
      )}

      {!isDashboardRoute && (
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/8 bg-[rgba(6,6,6,0.88)] px-3 pb-[calc(var(--safe-bottom)+0.75rem)] pt-3 backdrop-blur-2xl md:hidden">
        <div className="grid grid-cols-5 gap-2">
          {mobilePrimaryLinks.map((item) => {
            const active = isLinkActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href as any}
                className={[
                  "flex min-w-0 flex-col items-center justify-center gap-1 rounded-[22px] px-2 py-2.5 text-center transition",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-[var(--color-text-3)] hover:bg-white/[0.04] hover:text-white",
                ].join(" ")}>
                <item.icon size={18} className={active ? "text-[var(--color-primary)]" : ""} />
                <span className="truncate text-[10px] font-medium leading-none">
                  {t(item.labelKey as any)}
                </span>
              </Link>
            );
          })}
        </div>
        </nav>
      )}

      <main className="min-w-0 flex-1 px-4 pb-[calc(7.5rem+var(--safe-bottom))] pt-[calc(var(--safe-top)+0.75rem)] md:[margin-left:var(--sidebar-width)] md:px-8 md:pb-16 md:pt-6 xl:px-10">
        <DashboardTopbar
          userName={userName}
          userEmail={userEmail}
          avatarUrl={avatarUrl}
          professionalRole={professionalRole}
          rankTheme={rankTheme}
          rankTitle={rankTitle}
          nextRankTitle={nextRankTitle}
          rankLevel={rankLevel}
          score={score}
          pointsToNextLevel={pointsToNextLevel}
          onMenuToggle={() => setMobileOpen((current) => !current)}
          isDashboard={isDashboardRoute}
          navLinks={studyLinks}
        />
        {children}
      </main>
    </div>
  );
}
