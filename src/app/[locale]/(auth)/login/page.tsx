import LoginForm from "@/components/auth/LoginForm";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";
import { getAcademyMarketingCopy } from "@/data/academy-marketing";
import { Link } from "@/i18n/routing";
import { getUser } from "@/lib/auth/getUser";
import { redirect } from "next/navigation";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getUser();

  if (user) {
    redirect(`/${locale}/dashboard`);
  }

  const copy = getAcademyMarketingCopy(locale);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black lg:h-screen lg:overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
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

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col px-6 pb-8 pt-6 sm:px-8 lg:h-screen lg:px-10 lg:pb-6 xl:px-12">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            locale={locale}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/72 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <span aria-hidden="true">←</span>
            {locale === "en"
              ? "Go back homepage"
              : "Regresar a la pagina principal"}
          </Link>

          <LocaleSwitcher />
        </div>

        <main className="flex flex-1 items-center justify-center py-8 lg:min-h-0 lg:py-4">
          <section className="w-full max-w-[560px] rounded-[36px] border border-white/10 bg-[rgba(10,10,11,0.88)] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-8 xl:p-10">
            <div className="flex items-center gap-4">
              <AcademyMark />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-300">
                  Noctra Academy
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
                  {copy.access.loginTitle}
                </h2>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70">
              {copy.access.loginSubtitle}
            </p>

            <div className="mt-8 rounded-[30px] border border-white/10 bg-white/[0.03] p-7 md:p-9 xl:p-12">
              <LoginForm />
            </div>
          </section>
        </main>

        <footer className="mx-auto w-full max-w-[560px] rounded-[24px] border border-dashed border-white/10 bg-black/20 px-6 py-5 opacity-75">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/42">
            {locale === "en" ? "Access policy" : "Politica de acceso"}
          </p>
          <p className="mt-3 text-sm leading-7 text-white/70">
            {locale === "en"
              ? "This page is reserved for invited learners. If you do not have credentials yet, access must be enabled directly by Noctra Studio or your instructor."
              : "Esta pagina esta reservada para alumnos invitados. Si aun no tienes credenciales, el acceso debe ser habilitado directamente por Noctra Studio o por tu instructor."}
          </p>
        </footer>
      </div>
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
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M175.61,0H18.04C8.08,0,0,8.08,0,18.04v157.57c0,9.96,8.08,18.04,18.04,18.04h157.57c9.96,0,18.04-8.08,18.04-18.04V18.04c0-9.96-8.08-18.04-18.04-18.04ZM54.06,122.5c-20.17-31.18-11.25-72.8,19.93-92.97l73.04,112.9c-31.18,20.17-72.8,11.25-92.97-19.93Z" />
      </svg>
    </div>
  );
}
