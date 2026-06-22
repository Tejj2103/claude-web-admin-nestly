import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { MobileCardRow } from "@/components/mobile-card-row";
import { setPropertyHold } from "./actions";

function RowActions({ id, status }: { id: string; status: string }) {
  return (
    <div className="flex gap-2">
      <Link
        href={`/properties/${id}/edit`}
        className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        Edit
      </Link>
      {status !== "hold" && (
        <form
          action={async () => {
            "use server";
            await setPropertyHold(id);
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
  );
}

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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Properties</h1>
          <p className="mt-1 text-sm text-zinc-500">{(properties ?? []).length} listings.</p>
        </div>
        <Link
          href="/properties/new"
          className="self-start rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          New property
        </Link>
      </div>

      <form className="flex flex-col gap-3 sm:flex-row sm:items-center" method="get">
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

      <div className="hidden overflow-hidden rounded-2xl border border-zinc-200 bg-white md:block">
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
                  <RowActions id={property.id} status={property.status} />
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

      <div className="flex flex-col gap-3 md:hidden">
        {(properties ?? []).map((property) => (
          <MobileCardRow
            key={property.id}
            fields={[
              { label: "Title", value: property.title },
              { label: "Area", value: property.city || "—" },
              { label: "Category", value: property.category },
              { label: "Price", value: `₹${property.price.toLocaleString("en-IN")}` },
              { label: "Status", value: <span className="capitalize">{property.status}</span> },
            ]}
            actions={<RowActions id={property.id} status={property.status} />}
          />
        ))}
        {(properties ?? []).length === 0 && (
          <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-center text-zinc-400">
            No properties match these filters.
          </p>
        )}
      </div>
    </div>
  );
}
