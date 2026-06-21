import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { setPropertyHold } from "./actions";

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; city?: string }>;
}) {
  const { status, city } = await searchParams;
  const supabase = createAdminClient();

  let query = supabase
    .from("properties")
    .select("id, title, city, price, category, status, created_at")
    .order("created_at", { ascending: false });

  if (status) query = query.eq("status", status);
  if (city) query = query.eq("city", city);

  const [{ data: properties }, { data: cityRows }] = await Promise.all([
    query,
    supabase.from("properties").select("city").not("city", "is", null),
  ]);

  const cities = Array.from(new Set((cityRows ?? []).map((row) => row.city).filter(Boolean))).sort();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Properties</h1>
          <p className="mt-1 text-sm text-zinc-500">{(properties ?? []).length} listings.</p>
        </div>
        <Link
          href="/properties/new"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          New property
        </Link>
      </div>

      <form className="flex gap-3" method="get">
        <select
          name="status"
          defaultValue={status ?? ""}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        >
          <option value="">All statuses</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="rented">Rented</option>
          <option value="hold">On Hold</option>
        </select>
        <select
          name="city"
          defaultValue={city ?? ""}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        >
          <option value="">All areas</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Filter
        </button>
      </form>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Area</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {(properties ?? []).map((property) => (
              <tr key={property.id}>
                <td className="px-4 py-3 text-zinc-900">{property.title}</td>
                <td className="px-4 py-3 text-zinc-600">{property.city || "—"}</td>
                <td className="px-4 py-3 text-zinc-600">{property.category}</td>
                <td className="px-4 py-3 text-zinc-600">₹{property.price.toLocaleString("en-IN")}</td>
                <td className="px-4 py-3 text-zinc-600 capitalize">{property.status}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Link
                      href={`/properties/${property.id}/edit`}
                      className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                    >
                      Edit
                    </Link>
                    {property.status !== "hold" && (
                      <form
                        action={async () => {
                          "use server";
                          await setPropertyHold(property.id);
                        }}
                      >
                        <button
                          type="submit"
                          className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </form>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {(properties ?? []).length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-zinc-400">
                  No properties match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
