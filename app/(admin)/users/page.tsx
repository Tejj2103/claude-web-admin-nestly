import { createAdminClient } from "@/lib/supabase/admin";
import { MobileCardRow } from "@/components/mobile-card-row";
import { setUserBlocked } from "./actions";

function StatusBadge({ blocked }: { blocked: boolean }) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${
        blocked ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
      }`}
    >
      {blocked ? "Blocked" : "Active"}
    </span>
  );
}

function BlockButton({ clerkUserId, isBlocked }: { clerkUserId: string; isBlocked: boolean }) {
  return (
    <form
      action={async () => {
        "use server";
        await setUserBlocked(clerkUserId, !isBlocked);
      }}
    >
      <button
        type="submit"
        className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        {isBlocked ? "Unblock" : "Block"}
      </button>
    </form>
  );
}

export default async function UsersPage() {
  const supabase = createAdminClient();
  const { data: users } = await supabase
    .from("user_profiles")
    .select("clerk_user_id, username, full_name, email, phone, is_blocked, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Users</h1>
        <p className="mt-1 text-sm text-zinc-500">{(users ?? []).length} total users.</p>
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-zinc-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Username</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {(users ?? []).map((user) => (
              <tr key={user.clerk_user_id}>
                <td className="px-4 py-3 text-zinc-900">{user.full_name || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{user.username || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{user.email || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{user.phone || "—"}</td>
                <td className="px-4 py-3">
                  <StatusBadge blocked={user.is_blocked} />
                </td>
                <td className="px-4 py-3">
                  <BlockButton clerkUserId={user.clerk_user_id} isBlocked={user.is_blocked} />
                </td>
              </tr>
            ))}
            {(users ?? []).length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-zinc-400">
                  No users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {(users ?? []).map((user) => (
          <MobileCardRow
            key={user.clerk_user_id}
            fields={[
              { label: "Name", value: user.full_name || "—" },
              { label: "Username", value: user.username || "—" },
              { label: "Email", value: user.email || "—" },
              { label: "Phone", value: user.phone || "—" },
              { label: "Status", value: <StatusBadge blocked={user.is_blocked} /> },
            ]}
            actions={<BlockButton clerkUserId={user.clerk_user_id} isBlocked={user.is_blocked} />}
          />
        ))}
        {(users ?? []).length === 0 && (
          <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-center text-zinc-400">
            No users yet.
          </p>
        )}
      </div>
    </div>
  );
}
