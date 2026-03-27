import PublicNavbar from "@/components/layout/PublicNavbar";
import { getAcademyMarketingCopy } from "@/data/academy-marketing";
import { Link } from "@/i18n/routing";
import { getUser } from "@/lib/auth/getUser";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { redirect } from "next/navigation";
import {
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Cloud,
  Gauge,
  Globe,
  GraduationCap,
  LockKeyholeOpen,
  Network,
  NotebookText,
  Palette,
  RefreshCcw,
  Shield,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Waypoints,
  Zap,
} from "lucide-react";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getUser();
  const isSpanish = locale === "es";

  if (user) {
    redirect(`/${locale}/dashboard`);
  }

  const copy = getAcademyMarketingCopy(locale);

  const methodologyIcons = [Target, BookOpen, ShieldCheck, LockKeyholeOpen];
  const mechanicIcons = [Trophy, Zap, BadgeCheck, Waypoints];
  const trackIcons = [
    GraduationCap,
    Globe,
    BrainCircuit,
    BookOpen,
    Cloud,
    Shield,
    Network,
    Palette,
    Briefcase,
  ];
  const interviewIcons = [Globe, Cloud, Shield];
  const extraIcons = [RefreshCcw, Briefcase, NotebookText, Gauge, Users];

  return (
    <div className="min-h-screen bg-[#050505] font-sans text-white selection:bg-white selection:text-black">
      <PublicNavbar locale={locale} navigation={copy.navigation} />

      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.09),transparent_26%),radial-gradient(circle_at_20%_28%,rgba(255,255,255,0.05),transparent_18%),radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.04),transparent_16%)]" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.38) 0.7px, transparent 0.8px)",
              backgroundPosition: "0 0, 18px 18px",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.1),#050505_88%)]" />
        </div>

        <section
          id="home"
          className="relative px-5 pb-20 pt-[184px] sm:px-6 sm:pt-[208px] lg:px-8 lg:pt-[232px]">
          <div className="mx-auto max-w-[1180px]">
            <div className="mx-auto flex w-full max-w-[1080px] flex-col items-center text-center">
              <div className="inline-flex items-center rounded-full border border-emerald-400/18 bg-emerald-400/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-300 sm:text-[11px]">
                {copy.hero.badge}
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.4em] text-white/42 sm:text-[11px]">
                {copy.hero.eyebrow}
              </p>

              <div
                className={cn(
                  "relative mt-6 w-full",
                  isSpanish ? "max-w-[1040px]" : "max-w-[1180px]",
                )}>
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.08)_0%,rgba(52,211,153,0.03)_34%,transparent_72%)] blur-3xl animate-pulse" />
                <h1
                  className={cn(
                    "relative mx-auto text-center text-5xl font-semibold tracking-[-0.03em] text-white sm:text-6xl md:text-8xl",
                    isSpanish
                      ? "max-w-[1040px] lg:text-[5.35rem] lg:leading-[1.04] xl:text-[5.85rem]"
                      : "max-w-[1180px] lg:text-[5.9rem] lg:leading-[1.04] xl:text-[5.85rem]",
                  )}>
                  {copy.hero.title.split("\n").map((line) => (
                    <span
                      key={line}
                      className={cn(
                        "block text-center",
                        !isSpanish && "whitespace-nowrap",
                      )}>
                      {line}
                    </span>
                  ))}
                </h1>
              </div>

              <p className="mt-8 max-w-3xl text-center text-base leading-8 text-white/70 md:text-xl md:leading-9">
                {copy.hero.description}
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="#methodology"
                  className="inline-flex h-14 min-w-[220px] items-center justify-center gap-2 rounded-full bg-white px-8 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition hover:bg-neutral-200">
                  {copy.hero.primaryCta}
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#access"
                  className="inline-flex h-14 min-w-[220px] items-center justify-center rounded-full border border-white/12 bg-white/[0.02] px-8 text-[12px] font-bold uppercase tracking-[0.18em] text-white/78 transition hover:border-white/20 hover:bg-white/[0.04] hover:text-white">
                  {copy.hero.secondaryCta}
                </a>
              </div>

              <div className="mt-10 flex w-full max-w-[1040px] flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-white/8 py-4">
                {copy.stats.map((stat) => (
                  <div
                    key={`${stat.value}-${stat.label}`}
                    className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-white/62">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.55)]" />
                    <span>{stat.value}</span>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
              <article className="relative overflow-hidden rounded-[30px] border border-white/8 bg-white/[0.02] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-sm md:p-8">
                <div className="absolute inset-y-0 left-0 w-1 bg-emerald-400/50" />
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-300">
                  {copy.hero.panelLabel}
                </p>
                <h2 className="mt-5 max-w-[14ch] text-3xl font-semibold tracking-[-0.05em] text-white md:text-4xl">
                  {copy.hero.panelTitle}
                </h2>
                <p className="mt-6 max-w-2xl text-sm leading-7 text-white/72">
                  {copy.hero.panelFootnote}
                </p>

                <div className="mt-10 rounded-[24px] border border-dashed border-white/10 px-5 py-5">
                  <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
                    {copy.hero.progressSteps.map((step, index) => (
                      <div key={step} className="contents">
                        <div
                          className={`flex items-center gap-3 rounded-full border px-4 py-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
                            index === 1
                              ? "border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300"
                              : "border-white/10 bg-white/[0.02] text-white/54"
                          }`}>
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              index === 1 ? "bg-emerald-400" : "bg-white/18"
                            }`}
                          />
                          {step}
                        </div>
                        {index < copy.hero.progressSteps.length - 1 ? (
                          <div className="hidden h-px bg-white/10 md:block" />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              <article className="rounded-[30px] border border-white/8 bg-white/[0.02] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-sm md:p-8">
                <div className="space-y-4">
                  {copy.hero.panelItems.map((item) => (
                    <div
                      key={item}
                      className="flex gap-4 rounded-[22px] border border-white/8 bg-black/20 px-4 py-4">
                      <span className="mt-0.5 text-base font-semibold text-emerald-400">
                        ✓
                      </span>
                      <p className="text-sm leading-7 text-white/74">
                        {item.replace(/^✓\s*/, "")}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="relative z-10 border-t border-white/6 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <SectionHeading
              eyebrow={copy.audiences.eyebrow}
              title={copy.audiences.title}
              description={copy.audiences.description}
            />

            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {copy.audiences.items.map((audience) => (
                <article
                  key={audience.title}
                  className="rounded-[30px] border border-white/8 bg-white/[0.02] p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-300">
                    {audience.eyebrow}
                  </p>
                  <h3 className="mt-5 max-w-[18ch] text-3xl font-semibold tracking-[-0.02em] text-white">
                    {audience.title}
                  </h3>
                  <p className="mt-5 text-sm leading-8 text-white/76">
                    {audience.description}
                  </p>

                  <div className="mt-8 space-y-4">
                    {audience.bullets.map((bullet) => (
                      <div key={bullet} className="flex gap-4">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <p className="text-sm leading-7 text-white/80">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="methodology"
          className="relative z-10 border-t border-white/6 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <SectionHeading
              eyebrow={copy.methodology.eyebrow}
              title={copy.methodology.title}
              description={copy.methodology.description}
            />

            <div className="relative mt-14">
              <div className="pointer-events-none absolute left-[12%] right-[12%] top-[5.4rem] hidden border-t border-dashed border-emerald-400/30 xl:block" />

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {copy.methodology.steps.map((step, index) => {
                  const Icon =
                    methodologyIcons[index % methodologyIcons.length];

                  return (
                    <article
                      key={step.title}
                      className="relative z-10 rounded-[28px] border border-white/8 bg-white/[0.02] p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-emerald-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.28em] text-white/36">
                        {step.step}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-white">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-white/76">
                        {step.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              <article className="rounded-[30px] border border-emerald-400/12 bg-emerald-950/20 p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-300">
                  {copy.methodology.mechanicsTitle}
                </p>
                <h3 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.05em] text-white">
                  {copy.methodology.title}
                </h3>
                <p className="mt-5 max-w-2xl text-sm leading-8 text-white/80">
                  {copy.methodology.mechanicsDescription}
                </p>

                <div className="mt-8 grid gap-3">
                  {copy.methodology.mechanicsComparison.map((row) => (
                    <div
                      key={`${row.before}-${row.after}`}
                      className="flex flex-col gap-3 rounded-[22px] border border-white/8 bg-black/20 px-4 py-4 text-sm leading-7 text-white/76 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-white/48">{row.before}</span>
                      <span className="text-emerald-300">{row.after}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-[24px] border border-emerald-400/16 bg-black/20 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-300">
                    {copy.methodology.repetitionTitle}
                  </p>
                  <p className="mt-4 text-sm leading-8 text-white/80">
                    {copy.methodology.repetitionDescription}
                  </p>

                  <div className="mt-6 space-y-3">
                    {copy.methodology.repetitionBullets.map((bullet) => (
                      <div key={bullet} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <p className="text-sm leading-7 text-white/78">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              <article className="grid gap-4 md:grid-cols-2">
                {copy.methodology.mechanics.map((mechanic, index) => {
                  const Icon = mechanicIcons[index % mechanicIcons.length];

                  return (
                    <div
                      key={mechanic.title}
                      className="rounded-[24px] border border-white/8 bg-white/[0.015] p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-emerald-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em] text-white">
                        {mechanic.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-white/76">
                        {mechanic.description}
                      </p>
                    </div>
                  );
                })}
              </article>
            </div>

            <div className="mt-5">
              <article className="rounded-[30px] border border-white/8 bg-white/[0.02] p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-300">
                  {copy.methodology.examTitle}
                </p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-white">
                  {copy.methodology.examDescription}
                </h3>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {copy.methodology.examBullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex gap-4 rounded-[22px] border border-white/8 bg-white/[0.015] px-4 py-4">
                      <span className="mt-0.5 text-base font-semibold text-emerald-400">
                        ✓
                      </span>
                      <p className="text-sm leading-7 text-white/80">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          id="tracks"
          className="relative z-10 border-t border-white/6 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <SectionHeading
              eyebrow={copy.tracks.eyebrow}
              title={copy.tracks.title}
              description={copy.tracks.description}
            />

            <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {copy.tracks.items.map((track, index) => {
                const Icon = trackIcons[index % trackIcons.length];

                return (
                  <article
                    key={track.title}
                    className="rounded-[28px] border border-white/8 bg-white/[0.02] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-emerald-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-white/38">
                        {track.status}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-white">
                      {track.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/76">
                      {track.description}
                    </p>
                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-300">
                      {track.focus}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="interviews"
          className="relative z-10 border-t border-white/6 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <SectionHeading
              eyebrow={copy.interviews.eyebrow}
              title={copy.interviews.title}
              description={copy.interviews.description}
            />

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {copy.interviews.areas.map((area, index) => {
                const Icon = interviewIcons[index % interviewIcons.length];

                return (
                  <article
                    key={area.title}
                    className="rounded-[30px] border border-white/8 bg-white/[0.02] p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-white">
                      {area.title}
                    </h3>
                    <p className="mt-4 text-sm leading-8 text-white/76">
                      {area.description}
                    </p>

                    <div className="mt-8 space-y-4">
                      {area.points.map((point) => (
                        <div key={point} className="flex gap-4">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <p className="text-sm leading-7 text-white/80">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative z-10 border-t border-white/6 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <SectionHeading
              eyebrow={copy.extras.eyebrow}
              title={copy.extras.title}
              description={copy.extras.description}
            />

            <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {copy.extras.items.map((item, index) => {
                const Icon = extraIcons[index % extraIcons.length];

                return (
                  <article
                    key={item.title}
                    className="rounded-[28px] border border-white/8 bg-white/[0.02] p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold tracking-[-0.03em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/76">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="access"
          className="relative z-10 border-t border-white/6 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <SectionHeading
              eyebrow={copy.access.eyebrow}
              title={copy.access.title}
              description={copy.access.description}
            />

            <div className="mt-14 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              <article className="rounded-[30px] border border-white/8 bg-white/[0.02] p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-300">
                  {copy.navigation.invitationLabel}
                </p>
                <div className="mt-8 space-y-4">
                  {copy.access.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex gap-4 rounded-[22px] border border-white/8 bg-white/[0.015] px-4 py-4">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <p className="text-sm leading-7 text-white/80">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-[32px] border border-white/10 bg-[rgba(10,10,11,0.88)] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-8">
                <div className="flex items-center gap-4">
                  <AcademyMark />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-300">
                      Noctra Academy
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
                      {locale === "en"
                        ? "Dedicated access only"
                        : "Acceso en pagina dedicada"}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-white/76">
                  {locale === "en"
                    ? "The landing explains the system and the invitation model. The actual sign-in experience lives on its own private access page for invited learners only."
                    : "La landing explica el sistema y el modelo por invitacion. El inicio de sesion real vive en su propia pagina privada de acceso solo para alumnos invitados."}
                </p>

                <div className="mt-8 space-y-4 rounded-[28px] border border-dashed border-white/10 px-6 py-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/38">
                    {locale === "en" ? "Access route" : "Ruta de acceso"}
                  </p>
                  <p className="text-sm leading-7 text-white/80">
                    {locale === "en"
                      ? "Review the methodology, request an invitation through Noctra Studio, then continue into the dedicated sign-in page with your credentials."
                      : "Revisa la metodologia, solicita invitacion a traves de Noctra Studio y despues continua a la pagina dedicada de inicio de sesion con tus credenciales."}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/login"
                    locale={locale}
                    className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition hover:bg-neutral-200">
                    {copy.navigation.ctaLabel}
                  </Link>
                  <a
                    href="#methodology"
                    className="inline-flex h-14 items-center justify-center rounded-full border border-white/12 bg-white/[0.02] px-8 text-[12px] font-bold uppercase tracking-[0.18em] text-white/82 transition hover:border-white/20 hover:bg-white/[0.04] hover:text-white">
                    {copy.hero.primaryCta}
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/6 px-5 py-10 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1180px]">
          <p className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.34em] text-white/34">
            <span>Built by</span>
            <span className="inline-flex items-center">
              <Image
                src="/favicon-light.svg"
                alt="Noctra"
                width={14}
                height={14}
                className="h-[13px] w-[13px] shrink-0"
              />
            </span>
            <span>for serious learners.</span>
          </p>
          <p className="mt-3 text-xs text-white/28">{copy.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-emerald-300 sm:text-[11px]">
        {eyebrow}
      </p>
      <h2 className="mt-5 text-4xl font-semibold tracking-[-0.02em] text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-6 text-sm leading-8 text-white/76 md:text-base">
        {description}
      </p>
    </div>
  );
}

function AcademyMark() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
      <svg
        viewBox="0 0 193.66 193.66"
        aria-hidden="true"
        className="h-7 w-7 text-white"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M175.61,0H18.04C8.08,0,0,8.08,0,18.04v157.57c0,9.96,8.08,18.04,18.04,18.04h157.57c9.96,0,18.04-8.08,18.04-18.04V18.04c0-9.96-8.08-18.04-18.04-18.04ZM54.06,122.5c-20.17-31.18-11.25-72.8,19.93-92.97l73.04,112.9c-31.18,20.17-72.8,11.25-92.97-19.93Z" />
      </svg>
    </div>
  );
}
