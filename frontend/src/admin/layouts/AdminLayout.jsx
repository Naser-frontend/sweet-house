import { useState } from "react";

import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fffafc] lg:flex">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close admin menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-50 bg-[#25191d]/30 backdrop-blur-[2px] lg:hidden"
        />
      )}
      <AdminSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <div className="min-w-0 flex-1">
        <AdminHeader
          isMenuOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((open) => !open)}
        />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
