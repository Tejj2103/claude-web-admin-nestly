import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

export async function logActivity(
  adminId: string,
  action: string,
  targetTable?: string,
  targetId?: string,
  details?: Record<string, unknown>
) {
  const supabase = createAdminClient();
  await supabase.from("admin_activity_log").insert({
    admin_id: adminId,
    action,
    target_table: targetTable ?? null,
    target_id: targetId ?? null,
    details: details ?? null,
  });
}
