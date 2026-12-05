import { Package, ShoppingBag, TrendingUp, Users } from "lucide-react";

import AdminLayout from "../layouts/AdminLayout";
import products from "../../data/products";

const statistics = [
  {
    label: "Total Sales",
    value: "؋ 125,000",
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

const salesData = [
  { month: "Jun", value: 18200 },
  { month: "Jul", value: 24600 },
  { month: "Aug", value: 21800 },
  { month: "Sep", value: 32400 },
  { month: "Oct", value: 28700 },
  { month: "Nov", value: 39300 },
];

const bestSellingProductData = [
  { productId: "chocolate-cake", unitsSold: 42 },
  { productId: "strawberry-cupcake", unitsSold: 36 },
  { productId: "chocolate-cookies", unitsSold: 31 },
  { productId: "candy-mix", unitsSold: 27 },
  { productId: "dark-chocolate", unitsSold: 22 },
];

const recentOrders = [
  { id: "#SH-1048", customer: "Ariana Ahmadi", date: "Nov 28, 2026", total: 1850, status: "Delivered" },
  { id: "#SH-1047", customer: "Farid Rahimi", date: "Nov 27, 2026", total: 920, status: "Confirmed" },
  { id: "#SH-1046", customer: "Mina Safi", date: "Nov 26, 2026", total: 1460, status: "Pending" },
  { id: "#SH-1045", customer: "Omid Noori", date: "Nov 25, 2026", total: 680, status: "Cancelled" },
  { id: "#SH-1044", customer: "Laila Ahmadi", date: "Nov 24, 2026", total: 2320, status: "Delivered" },
];

const bestSellingProducts = bestSellingProductData.map((item) => ({
  ...products.find((product) => product.id === item.productId),
  unitsSold: item.unitsSold,
}));

const chartWidth = 640;
const chartHeight = 240;
const chartPaddingX = 42;
const chartPaddingY = 28;
const chartMax = Math.ceil(Math.max(...salesData.map((item) => item.value)) / 10000) * 10000;
const chartPoints = salesData.map((item, index) => {
  const x = chartPaddingX + (index * (chartWidth - chartPaddingX * 2)) / (salesData.length - 1);
  const y = chartHeight - chartPaddingY - (item.value / chartMax) * (chartHeight - chartPaddingY * 2);

  return { ...item, x, y };
});

const statusClasses = {
  Pending: "bg-amber-100 text-amber-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

function AdminDashboard() {
  return (
    <AdminLayout>
      <div>
        <section className="rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffddea] p-6 shadow-[0_14px_34px_rgba(236,72,153,0.1)] sm:p-8 lg:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
            Welcome back
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl lg:text-5xl">
            Shakh-e Nabat Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Here is a quick overview of your Shakh-e Nabat store. These figures are mock data for now.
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

        <section className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <article className="min-w-0 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                  Store performance
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-2xl">
                  Sales Overview
                </h2>
              </div>
              <span className="rounded-full bg-pink-50 px-3 py-2 text-xs font-semibold text-pink-600">
                Last 6 months
              </span>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl bg-[#fff8fa] p-3 sm:p-4">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                role="img"
                aria-label="Monthly sales chart in Afghan afghanis for the last six months"
                className="h-56 w-full sm:h-64"
                preserveAspectRatio="none"
              >
                {[0, 1, 2, 3].map((line) => {
                  const y = chartPaddingY + (line * (chartHeight - chartPaddingY * 2)) / 3;

                  return (
                    <line
                      key={line}
                      x1={chartPaddingX}
                      x2={chartWidth - chartPaddingX}
                      y1={y}
                      y2={y}
                      stroke="#fbcfe8"
                      strokeDasharray="4 6"
                    />
                  );
                })}
                <polygon
                  points={`${chartPaddingX},${chartHeight - chartPaddingY} ${chartPoints.map((point) => `${point.x},${point.y}`).join(" ")} ${chartWidth - chartPaddingX},${chartHeight - chartPaddingY}`}
                  fill="url(#salesGradient)"
                />
                <defs>
                  <linearGradient id="salesGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#f472b6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#f472b6" stopOpacity="0.03" />
                  </linearGradient>
                </defs>
                <polyline
                  points={chartPoints.map((point) => `${point.x},${point.y}`).join(" ")}
                  fill="none"
                  stroke="#ec4899"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="4"
                />
                {chartPoints.map((point) => (
                  <circle
                    key={point.month}
                    cx={point.x}
                    cy={point.y}
                    r="5"
                    fill="white"
                    stroke="#ec4899"
                    strokeWidth="3"
                  />
                ))}
              </svg>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {salesData.map((item) => (
                <div key={item.month} className="rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-2.5">
                  <p className="text-xs font-semibold text-gray-500">{item.month}</p>
                  <p className="mt-1 text-sm font-bold text-[#25191d]">؋ {item.value.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="min-w-0 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                Top performers
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-2xl">
                Best Selling Products
              </h2>
            </div>

            <div className="mt-6 space-y-3">
              {bestSellingProducts.map((product, index) => (
                <div key={product.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-pink-100 bg-[#fffafc] p-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pink-100 text-xs font-bold text-pink-600">
                    {index + 1}
                  </span>
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-pink-50">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[9px] text-pink-400">No image</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="break-words text-sm font-bold text-[#25191d]">{product.name}</p>
                    <p className="mt-1 text-xs text-gray-500">{product.unitsSold} units sold</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-6 min-w-0 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                Store activity
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-2xl">
                Recent Orders
              </h2>
            </div>
            <span className="rounded-full bg-pink-50 px-3 py-2 text-xs font-semibold text-pink-600">
              5 mock orders
            </span>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-pink-100">
            <table className="w-full min-w-[680px] text-start text-sm">
              <thead className="bg-[#fff8fa] text-xs uppercase tracking-[0.12em] text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-4 font-bold">Order ID</th>
                  <th scope="col" className="px-4 py-4 font-bold">Customer</th>
                  <th scope="col" className="px-4 py-4 font-bold">Date</th>
                  <th scope="col" className="px-4 py-4 font-bold">Total Amount</th>
                  <th scope="col" className="px-4 py-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 bg-white">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="text-gray-600 transition hover:bg-pink-50/50">
                    <td className="whitespace-nowrap px-4 py-4 font-bold text-[#25191d]">{order.id}</td>
                    <td className="whitespace-nowrap px-4 py-4">{order.customer}</td>
                    <td className="whitespace-nowrap px-4 py-4">{order.date}</td>
                    <td className="whitespace-nowrap px-4 py-4 font-semibold text-pink-600">؋ {order.total.toLocaleString()}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusClasses[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
