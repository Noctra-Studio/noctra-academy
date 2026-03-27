import { getUser } from "@/lib/auth/getUser";
import { createClient } from "@/lib/supabase/server";
import { PATHS_MAP } from "@/data";
import { PathId } from "@/data/types";
import LearnSidebar from "@/components/learn/LearnSidebar";

export default async function LearnLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; path: string }>;
}) {
  const { path: pathId } = await params;
  const user = await getUser();

  const path = PATHS_MAP[pathId as PathId];
  if (!path) return children;

  return (
    <div
      style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      <LearnSidebar currentPath={path} />
      <main className="learn-main">
        {children}
      </main>
    </div>
  );
}
