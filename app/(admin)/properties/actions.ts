"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/current-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { logActivity } from "@/lib/log-activity";

function str(formData: FormData, key: string): string | null {
  const value = formData.get(key);
  if (typeof value !== "string" || value.trim() === "") return null;
  return value.trim();
}

function num(formData: FormData, key: string): number | null {
  const value = str(formData, key);
  return value === null ? null : Number(value);
}

function buildPropertyPayload(formData: FormData) {
  return {
    title: str(formData, "title") ?? "",
    location: str(formData, "location") ?? "",
    city: str(formData, "city"),
    state: str(formData, "state"),
    lat: num(formData, "lat"),
    lng: num(formData, "lng"),
    image_url: str(formData, "image_url") ?? "",
    description: str(formData, "description"),
    price: num(formData, "price") ?? 0,
    category: str(formData, "category") ?? "Apartment",
    badge: str(formData, "badge"),
    area_sqm: num(formData, "area_sqm"),
    bedrooms: num(formData, "bedrooms"),
    bathrooms: num(formData, "bathrooms"),
    furnished: str(formData, "furnished"),
    parking: str(formData, "parking"),
    status: str(formData, "status") ?? "available",
    available_from: str(formData, "available_from"),
  };
}

async function replaceGalleryImages(propertyId: string, formData: FormData) {
  const supabase = createAdminClient();
  const raw = String(formData.get("gallery_urls") ?? "");
  const urls = raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  await supabase.from("property_images").delete().eq("property_id", propertyId);

  if (urls.length > 0) {
    await supabase.from("property_images").insert(
      urls.map((url, index) => ({
        property_id: propertyId,
        image_url: url,
        sort_order: index,
      }))
    );
  }
}

export async function createProperty(formData: FormData) {
  const admin = await requireAdmin();
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("properties")
    .insert(buildPropertyPayload(formData))
    .select("id")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to create property");
  }

  await replaceGalleryImages(data.id, formData);
  await logActivity(admin.id, "create_property", "properties", data.id);

  revalidatePath("/properties");
  redirect("/properties");
}

export async function updateProperty(propertyId: string, formData: FormData) {
  const admin = await requireAdmin();
  const supabase = createAdminClient();

  await supabase.from("properties").update(buildPropertyPayload(formData)).eq("id", propertyId);
  await replaceGalleryImages(propertyId, formData);
  await logActivity(admin.id, "update_property", "properties", propertyId);

  revalidatePath("/properties");
  redirect("/properties");
}

export async function setPropertyHold(propertyId: string) {
  const admin = await requireAdmin();
  const supabase = createAdminClient();

  await supabase.from("properties").update({ status: "hold" }).eq("id", propertyId);
  await logActivity(admin.id, "delist_property", "properties", propertyId);

  revalidatePath("/properties");
}
