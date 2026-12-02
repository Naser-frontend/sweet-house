import { Package, ShoppingBag, TrendingUp, Users } from "lucide-react";

import AdminLayout from "../layouts/AdminLayout";

const statistics = [
  {
    label: "Total Sales",
    value: "125,000 AFN",
    icon: TrendingUp,
    detail: "Mock sales overview",
  },
  {
    label: "Total Orders",
    value: "48",
    icon: ShoppingBag,
    detail: "Mock order count",
  },
  {
    label: "Customers",
    value: "32",
    icon: Users,
    detail: "Mock customer count",
  },
  {
    label: "Products",
    value: "76",
    icon: Package,
    detail: "Mock product count",
  },
];

function AdminDashboard() {
  return (
    <AdminLayout>
      <div>
        <section className="rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffddea] p-6 shadow-[0_14px_34px_rgba(236,72,153,0.1)] sm:p-8 lg:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
            Welcome back
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl lg:text-5xl">
            Sweet House Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Here is a quick overview of your Sweet House store. These figures are mock data for now.
          </p>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((statistic) => {
            const Icon = statistic.icon;

            return (
              <article
                key={statistic.label}
                className="min-w-0 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(236,72,153,0.12)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-500">
                      {statistic.label}
                    </p>
                    <p className="mt-3 break-words text-2xl font-extrabold tracking-tight text-[#25191d] sm:text-3xl">
                      {statistic.value}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-pink-500">
                    <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-400">{statistic.detail}</p>
              </article>
            );
          })}
        </section>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
