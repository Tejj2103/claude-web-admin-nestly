import { createAdminClient } from "@/lib/supabase/admin";
import { MobileCardRow } from "@/components/mobile-card-row";
import { setVisitStatus } from "./actions";

const STATUS_OPTIONS = ["pending", "confirmed", "cancelled"];

function StatusForm({ id, status }: { id: string; status: string }) {
  return (
    <form
      action={async (formData: FormData) => {
        "use server";
        await setVisitStatus(id, formData);
      }}
      className="flex items-center gap-2"
    >
      <select name="status" defaultValue={status} className="rounded-lg border border-zinc-300 px-2 py-1 text-xs">
        {STATUS_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-lg border border-zinc-300 px-2 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        Save
      </button>
    </form>
  );
}

export default async function VisitsPage() {
  const supabase = createAdminClient();
  const { data: visits } = await supabase
    .from("visit_requests")
    .select("id, full_name, phone, requested_date, requested_time, status, properties(title)")
    .order("requested_date", { ascending: true });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Visit requests</h1>
        <p className="mt-1 text-sm text-zinc-500">{(visits ?? []).length} total requests.</p>
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-zinc-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {(visits ?? []).map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 text-zinc-900">
                  {(row.properties as { title?: string } | null)?.title ?? "—"}
                </td>
                <td className="px-4 py-3 text-zinc-600">{row.full_name || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{row.phone || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{row.requested_date}</td>
                <td className="px-4 py-3 text-zinc-600">{row.requested_time}</td>
                <td className="px-4 py-3">
                  <StatusForm id={row.id} status={row.status} />
                </td>
              </tr>
            ))}
            {(visits ?? []).length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-zinc-400">
                  No visit requests yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {(visits ?? []).map((row) => (
          <MobileCardRow
            key={row.id}
            fields={[
              { label: "Property", value: (row.properties as { title?: string } | null)?.title ?? "—" },
              { label: "Name", value: row.full_name || "—" },
              { label: "Phone", value: row.phone || "—" },
              { label: "Date", value: row.requested_date },
              { label: "Time", value: row.requested_time },
            ]}
            actions={<StatusForm id={row.id} status={row.status} />}
          />
        ))}
        {(visits ?? []).length === 0 && (
          <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-center text-zinc-400">
            No visit requests yet.
          </p>
        )}
      </div>
    </div>
  );
}
