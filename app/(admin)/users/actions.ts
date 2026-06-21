"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/current-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { logActivity } from "@/lib/log-activity";

export async function setUserBlocked(clerkUserId: string, isBlocked: boolean) {
  const admin = await requireAdmin();
  const supabase = createAdminClient();

  await supabase.from("user_profiles").update({ is_blocked: isBlocked }).eq("clerk_user_id", clerkUserId);

  await logActivity(
    admin.id,
    isBlocked ? "block_user" : "unblock_user",
    "user_profiles",
    clerkUserId
  );

  revalidatePath("/users");
}
