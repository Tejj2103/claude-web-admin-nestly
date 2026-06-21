import { PropertyForm } from "@/components/property-form";
import { createProperty } from "../actions";

export default function NewPropertyPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">New property</h1>
        <p className="mt-1 text-sm text-zinc-500">Create a new listing.</p>
      </div>

      <div className="max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6">
        <PropertyForm action={createProperty} />
      </div>
    </div>
  );
}
