interface Field {
  label: string;
  value: React.ReactNode;
}

export function MobileCardRow({
  fields,
  actions,
}: {
  fields: Field[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4">
      <dl className="flex flex-col gap-2">
        {fields.map((field) => (
          <div key={field.label} className="flex items-start justify-between gap-3 text-sm">
            <dt className="font-medium text-zinc-500">{field.label}</dt>
            <dd className="text-right text-zinc-900">{field.value}</dd>
          </div>
        ))}
      </dl>
      {actions && <div className="mt-3 flex justify-end gap-2 border-t border-zinc-100 pt-3">{actions}</div>}
    </div>
  );
}
