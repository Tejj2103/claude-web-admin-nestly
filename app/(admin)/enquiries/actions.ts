"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/current-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { logActivity } from "@/lib/log-activity";

export async function setEnquiryStatus(enquiryId: string, formData: FormData) {
  const admin = await requireAdmin();
  const supabase = createAdminClient();
  const status = String(formData.get("status") ?? "pending");

  await supabase.from("enquiries").update({ status }).eq("id", enquiryId);
  await logActivity(admin.id, "update_enquiry_status", "enquiries", enquiryId, { status });

  revalidatePath("/enquiries");
}
