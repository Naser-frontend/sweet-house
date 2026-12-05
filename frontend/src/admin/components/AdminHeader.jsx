import { Bell, Menu, UserCircle, X } from "lucide-react";

function AdminHeader({ isMenuOpen, onMenuClick }) {
  return (
    <header className="sticky top-0 z-40 border-b border-pink-100 bg-white/90 px-4 py-3 backdrop-blur sm:px-6 sm:py-4 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label={isMenuOpen ? "Close admin menu" : "Open admin menu"}
            aria-expanded={isMenuOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-600 transition hover:bg-pink-50 hover:text-pink-500 lg:hidden"
          >
            {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-pink-500 sm:text-xs sm:tracking-[0.2em]">
              Shakh-e Nabat Management
            </p>
            <h2 className="mt-1 truncate text-lg font-extrabold text-[#25191d] sm:text-2xl">
              Dashboard
            </h2>
          </div>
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
