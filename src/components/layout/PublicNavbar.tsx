"use client";

import * as React from "react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { AcademyMarketingCopy } from "@/data/academy-marketing";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";

interface PublicNavbarProps {
  locale: string;
  navigation: AcademyMarketingCopy["navigation"];
}

function AcademyBrandLogo() {
  return (
    <div className="flex items-center gap-4">
      <svg
        viewBox="0 0 764.93 193.66"
        aria-hidden="true"
        className="h-8 w-auto shrink-0 text-white"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M175.61,0H18.04C8.08,0,0,8.08,0,18.04v157.57c0,9.96,8.08,18.04,18.04,18.04h157.57c9.96,0,18.04-8.08,18.04-18.04V18.04c0-9.96-8.08-18.04-18.04-18.04ZM54.06,122.5c-20.17-31.18-11.25-72.8,19.93-92.97l73.04,112.9c-31.18,20.17-72.8,11.25-92.97-19.93Z" />
        <g>
          <path d="M245.45,131.84V61.91h15.12l29.48,44.51v-44.51h15.12v69.93h-15.12l-29.48-44.41v44.41h-15.12Z" />
          <path d="M373.6,132.97c-20.22,0-34.11-14.74-34.11-36.1s13.99-36.19,34.21-36.19,34.3,14.74,34.3,36.1-14.08,36.19-34.4,36.19ZM373.78,75.42c-11.34,0-18.14,8.03-18.14,21.36s6.8,21.45,18.14,21.45,18.05-8.22,18.05-21.45-6.8-21.36-18.05-21.36Z" />
          <path d="M438.43,96.97c0-21.83,13.89-36.19,34.77-36.19,17.48,0,30.05,10.02,32.22,25.7h-16.16c-2.08-6.99-8.03-10.96-16.44-10.96-11.34,0-18.24,8.03-18.24,21.36s6.99,21.36,18.24,21.36c8.6,0,14.93-4.25,16.82-11.15h15.88c-2.46,15.59-15.5,25.89-32.98,25.89-20.98,0-34.11-13.89-34.11-36Z" />
          <path d="M530.19,61.91h55v14.17h-19.84v55.75h-15.31v-55.75h-19.84v-14.17Z" />
          <path d="M617.98,131.84V61.91h27.03c17.01,0,26.65,8.22,26.65,22.68,0,9.07-3.88,15.5-11.62,19.47l12.28,27.78h-16.73l-10.49-24.47h-11.81v24.47h-15.31ZM633.29,93.95h11.62c6.71,0,10.58-3.4,10.58-9.36s-3.69-9.07-10.49-9.07h-11.72v18.43Z" />
          <path d="M700.2,131.84l24.95-69.93h14.93l24.85,69.93h-16.25l-4.91-14.74h-22.58l-5.01,14.74h-15.97ZM725.62,104.25h13.8l-5.01-14.93c-.76-2.36-1.61-5.1-1.89-6.8-.28,1.61-1.04,4.25-1.89,6.8l-5.01,14.93Z" />
        </g>
      </svg>

      <span className="h-6 w-px bg-white/16" />
      <span className="pt-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.34em] text-emerald-400">
        Academy
      </span>
    </div>
  );
}

export default function PublicNavbar({
  locale,
  navigation,
}: PublicNavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 44);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    if (!isOpen) return;

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyTouchAction = document.body.style.touchAction;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.touchAction = previousBodyTouchAction;
    };
  }, [isOpen]);

  const showChrome = isScrolled || isOpen;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-[1320px] px-5 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <div
          className={cn(
            "pointer-events-auto overflow-hidden rounded-[32px] transition-all duration-300",
            showChrome
              ? "border border-white/10 bg-[rgba(6,6,7,0.84)] shadow-[0_28px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl"
              : "border border-transparent bg-transparent shadow-none backdrop-blur-none",
          )}
        >
          <div className="flex h-[82px] items-center justify-between gap-4 px-5 sm:px-6 lg:grid lg:grid-cols-[minmax(0,320px)_1fr_minmax(0,420px)] lg:px-8">
            <div className="min-w-0 flex-1 lg:flex-none">
              <div className="flex items-center justify-start">
              <Link
                href="/"
                locale={locale}
                aria-label="Noctra Academy home"
                className="inline-flex max-w-full shrink-0 transition-opacity hover:opacity-85"
              >
                <AcademyBrandLogo />
              </Link>
              </div>
            </div>

            <div className="hidden h-11 items-center justify-center lg:flex">
              <div
                className={cn(
                  "h-full w-full max-w-[360px] rounded-full transition-opacity duration-300",
                  showChrome
                    ? "border border-white/6 bg-white/[0.02] opacity-100"
                    : "border border-transparent bg-transparent opacity-0",
                )}
              />
            </div>

            <div className="flex shrink-0 items-center justify-end gap-4 sm:gap-5 lg:gap-6">
              <div className="hidden md:block">
                <LocaleSwitcher variant="minimal" />
              </div>

              <Link
                href="/login"
                locale={locale}
                className="hidden h-12 min-w-[184px] items-center justify-center rounded-full bg-white px-8 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.22em] text-black transition hover:bg-neutral-200 md:inline-flex"
              >
                {navigation.ctaLabel}
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen((value) => !value)}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="group flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="hidden text-sm font-bold uppercase tracking-[0.22em] text-white md:block">
                  {locale === "en" ? "Menu" : "Menú"}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/16">
                  <span className="relative h-5 w-6">
                    <span
                      className={cn(
                        "absolute left-0 top-1.5 h-[1.5px] w-6 bg-white transition-all duration-300",
                        isOpen && "top-2.5 rotate-45",
                      )}
                    />
                    <span
                      className={cn(
                        "absolute left-0 top-3.5 h-[1.5px] w-6 bg-white transition-all duration-300",
                        isOpen && "top-2.5 -rotate-45",
                      )}
                    />
                  </span>
                </span>
              </button>
            </div>
          </div>

          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300",
              isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <div className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain border-t border-white/8 px-4 pb-[calc(var(--safe-bottom)+2rem)] pt-5 sm:max-h-[calc(100dvh-8.5rem)] sm:px-8 lg:max-h-none lg:overflow-visible lg:px-10">
                <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
                <nav className="grid gap-2">
                  {navigation.items.map((item, index) => (
                    <a
                      key={item.id}
                      href={`/${locale}#${item.id}`}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center gap-5 rounded-[26px] px-3 py-4 transition hover:bg-white/[0.03]"
                    >
                      <span className="font-mono text-xs text-white/38">
                        0{index + 1}
                      </span>
                      <span className="text-3xl font-semibold tracking-[-0.02em] text-white md:text-5xl">
                        {item.label}
                      </span>
                    </a>
                  ))}
                </nav>

                <aside className="flex flex-col justify-between gap-10 border-t border-white/8 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div className="space-y-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-white/35">
                      {locale === "en" ? "Platform status" : "Estado de plataforma"}
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm text-white/68">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
                        <span>
                          {locale === "en"
                            ? "Free, curated and invitation-only access."
                            : "Acceso gratuito, curado y solo por invitacion."}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-white/68">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
                        <span>
                          {locale === "en"
                            ? "Module exams unlock the next checkpoint."
                            : "Los examenes por modulo desbloquean el siguiente checkpoint."}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-6">
                  <div className="md:hidden">
                      <LocaleSwitcher variant="minimal" />
                    </div>
                    <Link
                      href="/login"
                      locale={locale}
                      className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 whitespace-nowrap text-xs font-bold uppercase tracking-[0.22em] text-black transition hover:bg-neutral-200"
                      onClick={() => setIsOpen(false)}
                    >
                      {navigation.ctaLabel}
                    </Link>
                  </div>
                </aside>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
