'use server';

import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth/getUser";
import { revalidatePath } from "next/cache";

export async function updateOnboardingProfile({
  experienceLevel,
  weeklyHours,
  onboardingPath,
  professionalRole,
  knownTech,
  learningObjectives,
}: {
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  weeklyHours: number;
  onboardingPath: 'beginner' | 'devops-ai';
  professionalRole?: string;
  knownTech?: string[];
  learningObjectives?: string[];
}) {
  const user = await getUser();
  const supabase = await createClient();

  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("profiles")
    .upsert({
      id: user.id,
      email: user.email!,
      experience_level: experienceLevel,
      weekly_hours: weeklyHours,
      onboarding_path: onboardingPath,
      onboarding_completed: true,
      onboarding_completed_at: new Date().toISOString(),
      professional_role: professionalRole,
      known_tech: knownTech,
      learning_objectives: learningObjectives,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'id',
      ignoreDuplicates: false
    });

  if (error) {
    console.error('Supabase error detail:', JSON.stringify(error, null, 2));
    throw error;
  }

  revalidatePath("/", "layout");
}

export async function updateRankTheme(rankTheme: "greek" | "latin" | "persian" | "egyptian" | "roman") {
  const user = await getUser();
  const supabase = await createClient();

  if (!user) {
    return { ok: false, error: "Unauthorized" };
  }

  const payload = {
    rank_theme: rankTheme,
    updated_at: new Date().toISOString(),
  };

  const { data: updatedProfile, error: updateError } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", user.id)
    .select("id")
    .maybeSingle();

  if (updateError) {
    console.error("Supabase error detail:", JSON.stringify(updateError, null, 2));
    return { ok: false, error: updateError.message };
  }

  if (!updatedProfile) {
    const { error: insertError } = await supabase.from("profiles").insert({
      id: user.id,
      email: user.email!,
      ...payload,
    });

    if (insertError) {
      console.error("Supabase error detail:", JSON.stringify(insertError, null, 2));
      return { ok: false, error: insertError.message };
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/[locale]/dashboard", "page");

  return { ok: true };
}

export async function updateProfileSettings({
  fullName,
  professionalRole,
  avatarUrl,
}: {
  fullName: string;
  professionalRole: string;
  avatarUrl?: string;
}) {
  const user = await getUser();
  const supabase = await createClient();

  if (!user) {
    return { ok: false, error: "Unauthorized" };
  }

  const payload = {
    full_name: fullName.trim() || null,
    professional_role: professionalRole.trim() || null,
    avatar_url: avatarUrl?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  const { data: updatedProfile, error: updateError } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", user.id)
    .select("id")
    .maybeSingle();

  if (updateError) {
    console.error("Supabase error detail:", JSON.stringify(updateError, null, 2));
    return { ok: false, error: updateError.message };
  }

  if (!updatedProfile) {
    const { error: insertError } = await supabase.from("profiles").insert({
      id: user.id,
      email: user.email!,
      ...payload,
    });

    if (insertError) {
      console.error("Supabase error detail:", JSON.stringify(insertError, null, 2));
      return { ok: false, error: insertError.message };
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/[locale]/dashboard", "page");

  return { ok: true };
}
