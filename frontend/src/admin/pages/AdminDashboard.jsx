import AdminLayout from "../layouts/AdminLayout";

function AdminDashboard() {
  return (
    <AdminLayout>
      <section className="rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffddea] p-6 shadow-[0_14px_34px_rgba(236,72,153,0.1)] sm:p-10 lg:p-14">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
          Welcome back
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl lg:text-5xl">
          Sweet House Admin Dashboard
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
          Your dashboard is ready. Product, order, and customer management will be connected here in the next steps.
        </p>
      </section>
    </AdminLayout>
  );
}

export default AdminDashboard;
