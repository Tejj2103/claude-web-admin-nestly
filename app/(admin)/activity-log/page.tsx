import { createAdminClient } from "@/lib/supabase/admin";
import { MobileCardRow } from "@/components/mobile-card-row";

export default async function ActivityLogPage() {
  const supabase = createAdminClient();
  const { data: logs } = await supabase
    .from("admin_activity_log")
    .select("id, action, target_table, target_id, details, created_at, admins(email)")
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Activity log</h1>
        <p className="mt-1 text-sm text-zinc-500">Most recent 200 admin actions.</p>
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-zinc-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">When</th>
              <th className="px-4 py-3 font-medium">Admin</th>
              <th className="px-4 py-3 font-medium">Action</th>
              <th className="px-4 py-3 font-medium">Target</th>
              <th className="px-4 py-3 font-medium">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {(logs ?? []).map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 text-zinc-600">
                  {new Date(row.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-zinc-900">
                  {(row.admins as { email?: string } | null)?.email ?? "—"}
                </td>
                <td className="px-4 py-3 text-zinc-600">{row.action}</td>
                <td className="px-4 py-3 text-zinc-600">
                  {row.target_table ? `${row.target_table} / ${row.target_id ?? "—"}` : "—"}
                </td>
                <td className="px-4 py-3 text-zinc-500">
                  {row.details ? JSON.stringify(row.details) : "—"}
                </td>
              </tr>
            ))}
            {(logs ?? []).length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-zinc-400">
                  No activity recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {(logs ?? []).map((row) => (
          <MobileCardRow
            key={row.id}
            fields={[
              { label: "When", value: new Date(row.created_at).toLocaleString() },
              { label: "Admin", value: (row.admins as { email?: string } | null)?.email ?? "—" },
              { label: "Action", value: row.action },
              {
                label: "Target",
                value: row.target_table ? `${row.target_table} / ${row.target_id ?? "—"}` : "—",
              },
              { label: "Details", value: row.details ? JSON.stringify(row.details) : "—" },
            ]}
          />
        ))}
        {(logs ?? []).length === 0 && (
          <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-center text-zinc-400">
            No activity recorded yet.
          </p>
        )}
      </div>
    </div>
  );
}
