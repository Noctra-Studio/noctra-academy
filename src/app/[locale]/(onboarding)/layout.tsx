import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth/getUser";

export default async function OnboardingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getUser();

  if (!user) {
    redirect(`/${locale}/login`);
  }

  return <div className="min-h-screen bg-[#0a0d14] text-white">{children}</div>;
}
