import { ArrowLeft, ClipboardList, Eye, MapPin, Phone, Search, ShoppingBag, X } from "lucide-react";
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
  {
    id: "#SH-1054",
    customer: "Ariana Ahmadi",
    phone: "+93 794 490 787",
    address: "Jebrael, Herat, Afghanistan",
    date: "Dec 2, 2026",
    total: 1850,
    deliveryFee: 100,
    status: "Pending",
    items: [
      { name: "Chocolate Cake", quantity: 1, price: 1250 },
      { name: "Strawberry Cupcake", quantity: 1, price: 500 },
    ],
  },
  {
    id: "#SH-1053",
    customer: "Farid Rahimi",
    phone: "+93 701 245 631",
    address: "Shaheed Square, Herat, Afghanistan",
    date: "Dec 1, 2026",
    total: 920,
    deliveryFee: 80,
    status: "Confirmed",
    items: [{ name: "Chocolate Cookies", quantity: 2, price: 420 }],
  },
  {
    id: "#SH-1052",
    customer: "Mina Safi",
    phone: "+93 788 320 514",
    address: "Gulha-e-Shahr, Herat, Afghanistan",
    date: "Nov 30, 2026",
    total: 1460,
    deliveryFee: 100,
    status: "Preparing",
    items: [
      { name: "Vanilla Cake", quantity: 1, price: 1360 },
    ],
  },
  {
    id: "#SH-1051",
    customer: "Omid Noori",
    phone: "+93 799 118 452",
    address: "Baraman, Herat, Afghanistan",
    date: "Nov 29, 2026",
    total: 680,
    deliveryFee: 80,
    status: "Out for Delivery",
    items: [{ name: "Candy Mix", quantity: 1, price: 600 }],
  },
  {
    id: "#SH-1050",
    customer: "Laila Ahmadi",
    phone: "+93 706 443 290",
    address: "Farah Road, Herat, Afghanistan",
    date: "Nov 28, 2026",
    total: 2320,
    deliveryFee: 120,
    status: "Delivered",
    items: [
      { name: "Chocolate Cake", quantity: 1, price: 1500 },
      { name: "Dark Chocolate", quantity: 1, price: 700 },
    ],
  },
  {
    id: "#SH-1049",
    customer: "Samiullah Wardak",
    phone: "+93 777 605 812",
    address: "Howz-e-Karbos, Herat, Afghanistan",
    date: "Nov 28, 2026",
    total: 1140,
    deliveryFee: 90,
    status: "Cancelled",
    items: [{ name: "Macaron Box", quantity: 1, price: 1050 }],
  },
  {
    id: "#SH-1048",
    customer: "Nadia Hamidi",
    phone: "+93 790 228 176",
    address: "Kohsan Street, Herat, Afghanistan",
    date: "Nov 27, 2026",
    total: 760,
    deliveryFee: 60,
    status: "Delivered",
    items: [{ name: "Chocolate Brownie", quantity: 2, price: 350 }],
  },
  {
    id: "#SH-1047",
    customer: "Zubair Mohammadi",
    phone: "+93 785 932 408",
    address: "Mokhtar Minaret Area, Herat, Afghanistan",
    date: "Nov 26, 2026",
    total: 1980,
    deliveryFee: 100,
    status: "Confirmed",
    items: [
      { name: "Strawberry Cupcake", quantity: 2, price: 500 },
      { name: "Candy Mix", quantity: 1, price: 880 },
    ],
  },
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
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const selectedSubtotal = selectedOrder
    ? selectedOrder.items.reduce((subtotal, item) => subtotal + item.quantity * item.price, 0)
    : 0;

  const filteredOrders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch = [order.id, order.customer]
        .some((value) => value.toLowerCase().includes(normalizedSearch));
      const matchesStatus = selectedStatus === "All" || order.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, selectedStatus]);

  const hasActiveFilters = searchTerm.trim() !== "" || selectedStatus !== "All";

  function updateOrderStatus(event) {
    const nextStatus = event.target.value;

    setOrders((currentOrders) => currentOrders.map((order) => (
      order.id === selectedOrderId ? { ...order, status: nextStatus } : order
    )));
  }

  function clearFilters() {
    setSearchTerm("");
    setSelectedStatus("All");
  }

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

        {selectedOrder && (
          <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 border-b border-pink-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedOrderId(null)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-pink-600 transition hover:text-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-200"
                >
                  <ArrowLeft size={17} aria-hidden="true" className="rtl:rotate-180" />
                  Back to order list
                </button>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                  Order details
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#25191d] sm:text-3xl">
                  {selectedOrder.id}
                </h2>
              </div>

              <label className="w-full sm:w-56">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-gray-500">
                  Update status
                </span>
                <select
                  aria-label={`Update status for ${selectedOrder.id}`}
                  value={selectedOrder.status}
                  onChange={updateOrderStatus}
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm font-semibold text-[#25191d] outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                >
                  {statusOptions.filter((status) => status !== "All").map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
              <div className="min-w-0">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#fff8fa] p-4">
                    <div className="flex items-center gap-2 text-pink-500">
                      <ShoppingBag size={17} aria-hidden="true" />
                      <p className="text-xs font-bold uppercase tracking-[0.12em]">Customer</p>
                    </div>
                    <p className="mt-3 font-bold text-[#25191d]">{selectedOrder.customer}</p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                      <Phone size={14} aria-hidden="true" />
                      {selectedOrder.phone}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#fff8fa] p-4">
                    <div className="flex items-center gap-2 text-pink-500">
                      <MapPin size={17} aria-hidden="true" />
                      <p className="text-xs font-bold uppercase tracking-[0.12em]">Delivery address</p>
                    </div>
                    <p className="mt-3 break-words text-sm leading-6 text-gray-600">{selectedOrder.address}</p>
                    <p className="mt-1 text-xs font-semibold text-gray-500">Order date: {selectedOrder.date}</p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-pink-100">
                  <div className="flex items-center justify-between gap-3 border-b border-pink-100 bg-[#fff8fa] px-4 py-4">
                    <h3 className="font-extrabold text-[#25191d]">Ordered Products</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClasses[selectedOrder.status]}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div className="divide-y divide-pink-100">
                    {selectedOrder.items.map((item) => (
                      <div key={item.name} className="flex flex-col items-start gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="break-words font-bold text-[#25191d]">{item.name}</p>
                          <p className="mt-1 text-sm text-gray-500">
                            Qty: {item.quantity} × {item.price.toLocaleString()} AFN
                          </p>
                        </div>
                  <div className="shrink-0 text-end">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400">Line total</p>
                          <p className="mt-1 whitespace-nowrap text-sm font-semibold text-pink-600">
                            {(item.quantity * item.price).toLocaleString()} AFN
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="h-fit rounded-xl bg-gradient-to-br from-[#fff7fa] to-[#ffe4ef] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">Payment summary</p>
                <h3 className="mt-2 text-xl font-extrabold text-[#25191d]">Order total</h3>
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#25191d]">{selectedSubtotal.toLocaleString()} AFN</span>
                  </div>
                  <div className="flex justify-between gap-4 text-gray-600">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-[#25191d]">{selectedOrder.deliveryFee.toLocaleString()} AFN</span>
                  </div>
                  <div className="border-t border-pink-200 pt-4">
                    <div className="flex justify-between gap-4 text-base font-extrabold text-[#25191d]">
                      <span>Total Amount</span>
                      <span className="text-pink-600">{selectedOrder.total.toLocaleString()} AFN</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        )}

        <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#25191d] sm:text-2xl">
                Order List
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredOrders.length} of {orders.length} orders shown
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_190px] lg:w-[500px]">
              <label className="relative block">
                <span className="sr-only">Search orders by ID or customer name</span>
                <Search
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-pink-400"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search orders"
                  className="w-full rounded-xl border border-pink-100 bg-[#fffafc] py-3 ps-10 pe-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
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
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg px-3 py-2 text-xs font-bold text-pink-600 transition hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-200 lg:self-center"
              >
                <X size={14} aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-pink-100">
            <table className="w-full min-w-[850px] text-start text-sm">
              <thead className="bg-[#fff8fa] text-xs uppercase tracking-[0.12em] text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-4 font-bold">Order ID</th>
                  <th scope="col" className="px-4 py-4 font-bold">Customer</th>
                  <th scope="col" className="px-4 py-4 font-bold">Date</th>
                  <th scope="col" className="px-4 py-4 font-bold">Total Amount</th>
                  <th scope="col" className="px-4 py-4 font-bold">Status</th>
                  <th scope="col" className="px-4 py-4 text-end font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 bg-white">
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className={`text-gray-600 transition hover:bg-pink-50/50 ${selectedOrderId === order.id ? "bg-pink-50/60" : ""}`}>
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
                      <td className="px-4 py-4 text-end">
                        <button
                          type="button"
                          onClick={() => setSelectedOrderId(order.id)}
                          aria-label={`View details for ${order.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-pink-600 transition hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-200"
                        >
                          <Eye size={15} aria-hidden="true" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-4 py-12 text-center text-sm text-gray-500">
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
