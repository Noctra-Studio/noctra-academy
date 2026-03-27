import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth/getUser";
import AppSidebar from "@/components/dashboard/AppSidebar";
import { createClient } from "@/lib/supabase/server";
import { TOTAL_TOPICS_COUNT } from "@/data";

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getUser();
  const supabase = await createClient();

  if (!user) {
    redirect(`/${locale}/login`);
  }

  // Fetch profile to check onboarding status
  const { data: profile } = await supabase
    .from("profiles")
    .select("experience_level")
    .eq("id", user.id)
    .single();

  if (!profile?.experience_level) {
    redirect(`/${locale}/onboarding`);
  }

  // Fetch completed topics count
  const { count: completedCount } = await supabase
    .from("topic_progress")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("completed", true);

  return (
    <AppSidebar
      completedCount={completedCount || 0}
      totalCount={TOTAL_TOPICS_COUNT}>
      {children}
    </AppSidebar>
  );
}
