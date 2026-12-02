import { Bell, UserCircle } from "lucide-react";

function AdminHeader() {
  return (
    <header className="border-b border-pink-100 bg-white/90 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
            Sweet House Management
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#25191d] sm:text-2xl">
            Dashboard
          </h2>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 transition hover:bg-pink-50 hover:text-pink-500"
          >
            <Bell size={19} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2 rounded-full bg-pink-50 px-3 py-2 text-sm font-semibold text-[#25191d]">
            <UserCircle size={19} className="text-pink-500" aria-hidden="true" />
            <span className="hidden sm:inline">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
