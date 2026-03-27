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
