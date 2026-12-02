import { NavLink } from "react-router-dom";
import {
  BarChart3,
  LayoutDashboard,
  MessageSquare,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Star,
  Tags,
  Users,
} from "lucide-react";

const adminLinks = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Products", icon: Package, path: "/admin/products" },
  { label: "Categories", icon: Tags, path: "/admin/categories" },
  { label: "Orders", icon: ShoppingBag, path: "/admin/orders" },
  { label: "Customers", icon: Users, path: "/admin/customers" },
  { label: "Messages", icon: MessageSquare, path: "/admin/messages" },
  { label: "Discounts", icon: Percent, path: "/admin/discounts" },
  { label: "Reviews", icon: Star, path: "/admin/reviews" },
  { label: "Reports", icon: BarChart3, path: "/admin/reports" },
  { label: "Settings", icon: Settings, path: "/admin/settings" },
];

const linkClass = ({ isActive }) =>
  `inline-flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition lg:w-full ${
    isActive
      ? "bg-pink-500 text-white shadow-sm"
      : "text-gray-600 hover:bg-pink-50 hover:text-pink-600"
  }`;

function AdminSidebar() {
  return (
    <aside className="border-b border-pink-100 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-4 py-5 sm:px-6 lg:block lg:px-6 lg:py-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500">
            Sweet House
          </p>
          <h1 className="mt-1 text-xl font-extrabold tracking-tight text-[#25191d]">
            Admin Panel
          </h1>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 sm:px-6 lg:flex-1 lg:flex-col lg:overflow-visible lg:px-4 lg:py-2">
        {adminLinks.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/admin"}
            className={linkClass}
          >
            <Icon size={18} aria-hidden="true" />
            <span className="whitespace-nowrap">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AdminSidebar;
