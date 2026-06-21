import Link from "next/link";
import { logout } from "./actions";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/users", label: "Users" },
  { href: "/properties", label: "Properties" },
  { href: "/enquiries", label: "Enquiries" },
  { href: "/visits", label: "Visits" },
  { href: "/activity-log", label: "Activity Log" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1">
      <aside className="flex w-56 flex-col border-r border-zinc-200 bg-white px-4 py-6">
        <h2 className="px-2 text-lg font-semibold text-zinc-900">Nestly Admin</h2>
        <nav className="mt-6 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={logout} className="mt-auto">
          <button
            type="submit"
            className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-zinc-500 hover:bg-zinc-100"
          >
            Sign out
          </button>
        </form>
      </aside>
      <main className="flex-1 bg-zinc-50 px-8 py-6">{children}</main>
    </div>
  );
}
