import { notFound, redirect } from "next/navigation";
import { PATHS_MAP } from "@/data";
import { PathId } from "@/data/types";

export default async function LearnPathPage({
  params,
}: {
  params: Promise<{ locale: string; path: string }>;
}) {
  const { locale, path: pathId } = await params;
  const path = PATHS_MAP[pathId as PathId];
  const firstPhase = path?.phases[0];

  if (!path || !firstPhase) {
    notFound();
  }

  redirect(`/${locale}/learn/${pathId}/${firstPhase.id}`);
}
