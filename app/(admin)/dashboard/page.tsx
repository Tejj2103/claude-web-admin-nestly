import { createAdminClient } from "@/lib/supabase/admin";
import { StatCard } from "@/components/stat-card";

function countByStatus(rows: { status: string }[]) {
  return rows.reduce<Record<string, number>>((acc, row) => {
    acc[row.status] = (acc[row.status] ?? 0) + 1;
    return acc;
  }, {});
}

export default async function DashboardPage() {
  const supabase = createAdminClient();

  const [
    { count: totalUsers },
    { count: blockedUsers },
    { data: properties },
    { data: enquiries },
    { data: visits },
    { data: recentEnquiries },
    { data: recentVisits },
    { data: recentSignups },
  ] = await Promise.all([
    supabase.from("user_profiles").select("*", { count: "exact", head: true }),
    supabase.from("user_profiles").select("*", { count: "exact", head: true }).eq("is_blocked", true),
    supabase.from("properties").select("status"),
    supabase.from("enquiries").select("status"),
    supabase.from("visit_requests").select("status"),
    supabase
      .from("enquiries")
      .select("id, full_name, created_at, properties(title)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("visit_requests")
      .select("id, full_name, created_at, properties(title)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("user_profiles")
      .select("clerk_user_id, username, email, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const propertyStatusCounts = countByStatus(properties ?? []);
  const enquiryStatusCounts = countByStatus(enquiries ?? []);
  const visitStatusCounts = countByStatus(visits ?? []);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Overview of users, listings, and requests.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard label="Total users" value={totalUsers ?? 0} />
        <StatCard label="Blocked users" value={blockedUsers ?? 0} />
        <StatCard label="Total properties" value={(properties ?? []).length} />
        <StatCard label="Total enquiries" value={(enquiries ?? []).length} />
        <StatCard label="Total visit requests" value={(visits ?? []).length} />
        <StatCard label="Available properties" value={propertyStatusCounts.available ?? 0} />
        <StatCard label="Pending enquiries" value={enquiryStatusCounts.pending ?? 0} />
        <StatCard label="Pending visits" value={visitStatusCounts.pending ?? 0} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h2 className="font-semibold text-zinc-900">Recent enquiries</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {(recentEnquiries ?? []).map((row) => (
              <li key={row.id} className="text-zinc-600">
                <span className="font-medium text-zinc-900">{row.full_name ?? "Someone"}</span>{" "}
                enquired about{" "}
                <span className="font-medium">{(row.properties as { title?: string } | null)?.title ?? "a property"}</span>
              </li>
            ))}
            {(recentEnquiries ?? []).length === 0 && (
              <li className="text-zinc-400">No enquiries yet.</li>
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h2 className="font-semibold text-zinc-900">Recent visit requests</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {(recentVisits ?? []).map((row) => (
              <li key={row.id} className="text-zinc-600">
                <span className="font-medium text-zinc-900">{row.full_name ?? "Someone"}</span>{" "}
                requested a visit to{" "}
                <span className="font-medium">{(row.properties as { title?: string } | null)?.title ?? "a property"}</span>
              </li>
            ))}
            {(recentVisits ?? []).length === 0 && (
              <li className="text-zinc-400">No visit requests yet.</li>
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h2 className="font-semibold text-zinc-900">Recent signups</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {(recentSignups ?? []).map((row) => (
              <li key={row.clerk_user_id} className="text-zinc-600">
                <span className="font-medium text-zinc-900">{row.username ?? row.email ?? "New user"}</span>
              </li>
            ))}
            {(recentSignups ?? []).length === 0 && (
              <li className="text-zinc-400">No signups yet.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
