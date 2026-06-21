import "server-only";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Re-checks the session inside the Server Action itself (not just relying on
 * middleware) per Next.js's data-security guidance — every Server Action
 * verifies auth independently.
 */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect("/login");
  }

  return { id: data.user.id, email: data.user.email ?? "" };
}
