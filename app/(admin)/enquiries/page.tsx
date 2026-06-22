import { createAdminClient } from "@/lib/supabase/admin";
import { MobileCardRow } from "@/components/mobile-card-row";
import { setEnquiryStatus } from "./actions";

const STATUS_OPTIONS = ["pending", "contacted", "closed"];

function StatusForm({ id, status }: { id: string; status: string }) {
  return (
    <form
      action={async (formData: FormData) => {
        "use server";
        await setEnquiryStatus(id, formData);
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

export default async function EnquiriesPage() {
  const supabase = createAdminClient();
  const { data: enquiries } = await supabase
    .from("enquiries")
    .select("id, full_name, phone, message, status, created_at, properties(title)")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Enquiries</h1>
        <p className="mt-1 text-sm text-zinc-500">{(enquiries ?? []).length} total enquiries.</p>
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-zinc-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Message</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {(enquiries ?? []).map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 text-zinc-900">
                  {(row.properties as { title?: string } | null)?.title ?? "—"}
                </td>
                <td className="px-4 py-3 text-zinc-600">{row.full_name || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{row.phone || "—"}</td>
                <td className="max-w-xs px-4 py-3 text-zinc-600">{row.message || "—"}</td>
                <td className="px-4 py-3">
                  <StatusForm id={row.id} status={row.status} />
                </td>
              </tr>
            ))}
            {(enquiries ?? []).length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-zinc-400">
                  No enquiries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {(enquiries ?? []).map((row) => (
          <MobileCardRow
            key={row.id}
            fields={[
              { label: "Property", value: (row.properties as { title?: string } | null)?.title ?? "—" },
              { label: "Name", value: row.full_name || "—" },
              { label: "Phone", value: row.phone || "—" },
              { label: "Message", value: row.message || "—" },
            ]}
            actions={<StatusForm id={row.id} status={row.status} />}
          />
        ))}
        {(enquiries ?? []).length === 0 && (
          <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-center text-zinc-400">
            No enquiries yet.
          </p>
        )}
      </div>
    </div>
  );
}
