"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/current-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { logActivity } from "@/lib/log-activity";

export async function setVisitStatus(visitId: string, formData: FormData) {
  const admin = await requireAdmin();
  const supabase = createAdminClient();
  const status = String(formData.get("status") ?? "pending");

  await supabase.from("visit_requests").update({ status }).eq("id", visitId);
  await logActivity(admin.id, "update_visit_status", "visit_requests", visitId, { status });

  revalidatePath("/visits");
}
