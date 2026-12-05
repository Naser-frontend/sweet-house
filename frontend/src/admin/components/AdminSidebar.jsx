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
  X,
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

function AdminSidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-[60] flex w-72 max-w-[85vw] flex-col border-r border-pink-100 bg-white shadow-xl transition-transform duration-300 rtl:left-auto rtl:right-0 rtl:border-l rtl:border-r-0 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 lg:shadow-none rtl:lg:left-auto rtl:lg:right-auto rtl:lg:border-l-0 rtl:lg:border-r ${
        isOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-5 sm:px-6 lg:block lg:px-6 lg:py-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500">
            Shakh-e Nabat
          </p>
          <h1 className="mt-1 text-xl font-extrabold tracking-tight text-[#25191d]">
            Admin Panel
          </h1>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin menu"
          className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-pink-50 hover:text-pink-500 lg:hidden"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 pb-6 sm:px-6 lg:px-4 lg:py-2">
        {adminLinks.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/admin"}
            onClick={onClose}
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
