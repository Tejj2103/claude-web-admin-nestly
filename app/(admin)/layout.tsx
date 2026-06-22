import { AdminNav } from "@/components/admin-nav";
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
    <div className="flex flex-1 flex-col md:flex-row">
      <AdminNav links={NAV_LINKS} logout={logout} />
      <main className="flex-1 bg-zinc-50 px-4 py-4 md:px-8 md:py-6">{children}</main>
    </div>
  );
}
