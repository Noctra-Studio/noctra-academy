'use server';

import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth/getUser";
import { revalidatePath } from "next/cache";

export async function toggleTopicProgress(topicId: string, completed: boolean) {
  const user = await getUser();
  const supabase = await createClient();

  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("topic_progress")
    .upsert({
      user_id: user.id,
      topic_id: topicId,
      completed,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,topic_id' });

  if (error) throw error;

  revalidatePath("/", "layout");
}
