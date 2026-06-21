import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { PropertyForm } from "@/components/property-form";
import { updateProperty } from "../../actions";

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();

  const [{ data: property }, { data: images }] = await Promise.all([
    supabase.from("properties").select("*").eq("id", id).maybeSingle(),
    supabase.from("property_images").select("image_url").eq("property_id", id).order("sort_order"),
  ]);

  if (!property) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">Edit property</h1>
        <p className="mt-1 text-sm text-zinc-500">{property.title}</p>
      </div>

      <div className="max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6">
        <PropertyForm
          action={updateProperty.bind(null, id)}
          values={property}
          galleryImages={(images ?? []).map((row) => ({ imageUrl: row.image_url }))}
        />
      </div>
    </div>
  );
}
