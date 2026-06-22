interface PropertyFormValues {
  title?: string;
  location?: string;
  city?: string;
  state?: string;
  lat?: number | null;
  lng?: number | null;
  image_url?: string;
  description?: string;
  price?: number;
  category?: string;
  badge?: string;
  area_sqm?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  furnished?: string;
  parking?: string;
  status?: string;
  available_from?: string;
}

interface GalleryImage {
  imageUrl: string;
}

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-zinc-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        required={required}
        step={type === "number" ? "any" : undefined}
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500"
      />
    </div>
  );
}

export function PropertyForm({
  action,
  values,
  galleryImages,
}: {
  action: (formData: FormData) => void;
  values?: PropertyFormValues;
  galleryImages?: GalleryImage[];
}) {
  return (
    <form action={action} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Title" name="title" defaultValue={values?.title} required />
        <Field label="Location (display text)" name="location" defaultValue={values?.location} required />
        <Field label="City / area" name="city" defaultValue={values?.city} />
        <Field label="State" name="state" defaultValue={values?.state} />
        <Field label="Latitude" name="lat" type="number" defaultValue={values?.lat} />
        <Field label="Longitude" name="lng" type="number" defaultValue={values?.lng} />
        <Field label="Cover image URL" name="image_url" defaultValue={values?.image_url} required />
        <Field label="Price (₹)" name="price" type="number" defaultValue={values?.price} required />

        <div className="flex flex-col gap-1">
          <label htmlFor="category" className="text-sm font-medium text-zinc-700">
            Category
          </label>
          <select
            id="category"
            name="category"
            defaultValue={values?.category ?? "Apartment"}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          >
            <option value="Apartment">Apartment</option>
            <option value="Houses">Houses</option>
            <option value="Retail">Retail</option>
            <option value="Lease">Lease</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="status" className="text-sm font-medium text-zinc-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={values?.status ?? "available"}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          >
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="rented">Rented</option>
            <option value="hold">On Hold</option>
          </select>
        </div>

        <Field label="Badge (optional)" name="badge" defaultValue={values?.badge} />
        <Field label="Available from" name="available_from" type="date" defaultValue={values?.available_from} />
        <Field label="Area (sqm)" name="area_sqm" type="number" defaultValue={values?.area_sqm} />
        <Field label="Bedrooms" name="bedrooms" type="number" defaultValue={values?.bedrooms} />
        <Field label="Bathrooms" name="bathrooms" type="number" defaultValue={values?.bathrooms} />

        <div className="flex flex-col gap-1">
          <label htmlFor="furnished" className="text-sm font-medium text-zinc-700">
            Furnished
          </label>
          <select
            id="furnished"
            name="furnished"
            defaultValue={values?.furnished ?? ""}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          >
            <option value="">—</option>
            <option value="Furnished">Furnished</option>
            <option value="Semi-Furnished">Semi-Furnished</option>
            <option value="Unfurnished">Unfurnished</option>
          </select>
        </div>

        <Field label="Parking" name="parking" defaultValue={values?.parking} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="description" className="text-sm font-medium text-zinc-700">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={values?.description}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="gallery_urls" className="text-sm font-medium text-zinc-700">
          Gallery image URLs (one per line, in display order)
        </label>
        <textarea
          id="gallery_urls"
          name="gallery_urls"
          rows={5}
          defaultValue={(galleryImages ?? []).map((img) => img.imageUrl).join("\n")}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500"
        />
      </div>

      <button
        type="submit"
        className="self-start rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
      >
        Save property
      </button>
    </form>
  );
}
