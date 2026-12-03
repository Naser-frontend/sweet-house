import { ClipboardList, Search } from "lucide-react";
import { useMemo, useState } from "react";

import AdminLayout from "../layouts/AdminLayout";

const statusOptions = [
  "All",
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const mockOrders = [
  { id: "#SH-1054", customer: "Ariana Ahmadi", date: "Dec 2, 2026", total: 1850, status: "Pending" },
  { id: "#SH-1053", customer: "Farid Rahimi", date: "Dec 1, 2026", total: 920, status: "Confirmed" },
  { id: "#SH-1052", customer: "Mina Safi", date: "Nov 30, 2026", total: 1460, status: "Preparing" },
  { id: "#SH-1051", customer: "Omid Noori", date: "Nov 29, 2026", total: 680, status: "Out for Delivery" },
  { id: "#SH-1050", customer: "Laila Ahmadi", date: "Nov 28, 2026", total: 2320, status: "Delivered" },
  { id: "#SH-1049", customer: "Samiullah Wardak", date: "Nov 28, 2026", total: 1140, status: "Cancelled" },
  { id: "#SH-1048", customer: "Nadia Hamidi", date: "Nov 27, 2026", total: 760, status: "Delivered" },
  { id: "#SH-1047", customer: "Zubair Mohammadi", date: "Nov 26, 2026", total: 1980, status: "Confirmed" },
];

const statusClasses = {
  Pending: "bg-amber-100 text-amber-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Preparing: "bg-purple-100 text-purple-700",
  "Out for Delivery": "bg-indigo-100 text-indigo-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredOrders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return mockOrders.filter((order) => {
      const matchesSearch = [order.id, order.customer]
        .some((value) => value.toLowerCase().includes(normalizedSearch));
      const matchesStatus = selectedStatus === "All" || order.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, selectedStatus]);

  return (
    <AdminLayout>
      <div className="min-w-0">
        <section className="rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffddea] p-6 shadow-[0_14px_34px_rgba(236,72,153,0.1)] sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-pink-500 sm:h-14 sm:w-14">
              <ClipboardList size={25} strokeWidth={1.9} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
                Store activity
              </p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
                Orders
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                Review recent customer orders and track their current status.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#25191d] sm:text-2xl">
                Order List
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredOrders.length} of {mockOrders.length} orders shown
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_190px] lg:w-[500px]">
              <label className="relative block">
                <span className="sr-only">Search orders by ID or customer name</span>
                <Search
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-pink-400"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search orders"
                  className="w-full rounded-xl border border-pink-100 bg-[#fffafc] py-3 pl-10 pr-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </label>

              <label>
                <span className="sr-only">Filter orders by status</span>
                <select
                  value={selectedStatus}
                  onChange={(event) => setSelectedStatus(event.target.value)}
                  className="w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status === "All" ? "All statuses" : status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-pink-100">
            <table className="w-full min-w-[760px] text-left text-sm">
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
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="text-gray-600 transition hover:bg-pink-50/50">
                      <td className="whitespace-nowrap px-4 py-4 font-bold text-[#25191d]">{order.id}</td>
                      <td className="whitespace-nowrap px-4 py-4">{order.customer}</td>
                      <td className="whitespace-nowrap px-4 py-4">{order.date}</td>
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-pink-600">
                        {order.total.toLocaleString()} AFN
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${statusClasses[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-12 text-center text-sm text-gray-500">
                      No orders match your search or status filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}

export default AdminOrders;
