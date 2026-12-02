import { ClipboardList } from "lucide-react";

import AdminLayout from "../layouts/AdminLayout";

function AdminPlaceholder({ title, message }) {
  return (
    <AdminLayout>
      <section className="rounded-3xl border border-pink-100 bg-white p-6 text-center shadow-[0_14px_34px_rgba(236,72,153,0.1)] sm:p-10 lg:p-14">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 text-pink-500">
          <ClipboardList size={30} strokeWidth={1.8} aria-hidden="true" />
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
          Admin Section
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
          {message}
        </p>
      </section>
    </AdminLayout>
  );
}

export default AdminPlaceholder;
