
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart } from "lucide-react";
import { useCart } from "../context/useCart";
import { useFavorites } from "../context/FavoritesContext";
import { LANGUAGE_STORAGE_KEY } from "../i18n/index.js";
import logo from "../assets/logo.png";

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition-colors duration-200 ${
    isActive
      ? "text-pink-500"
      : "text-gray-700 hover:text-pink-500"
  }`;

const actionLinkClass = ({ isActive }) =>
  `relative inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 ${
    isActive
      ? "text-pink-500"
      : "text-gray-700 hover:text-pink-500"
  }`;

const mobileActionLinkClass = ({ isActive }) =>
  `relative flex h-10 w-10 items-center justify-center rounded-full transition ${
    isActive
      ? "bg-pink-50 text-pink-500"
      : "text-gray-700 hover:bg-pink-50 hover:text-pink-500"
  }`;

function LanguageSwitcher({ currentLanguage, onChange }) {
  const { t } = useTranslation();

  return (
    <div
      aria-label={t("navbar.languageSelector")}
      className="inline-flex items-center rounded-full border border-pink-200 bg-white/70 p-1 text-xs font-bold shadow-sm"
    >
      <button
        type="button"
        aria-pressed={currentLanguage === "fa"}
        onClick={() => onChange("fa")}
        className={`rounded-full px-2.5 py-1 transition sm:px-3 ${
          currentLanguage === "fa"
            ? "bg-pink-500 text-white"
            : "text-gray-600 hover:text-pink-500"
        }`}
      >
        فارسی
      </button>
      <button
        type="button"
        aria-pressed={currentLanguage === "en"}
        onClick={() => onChange("en")}
        className={`rounded-full px-2.5 py-1 transition sm:px-3 ${
          currentLanguage === "en"
            ? "bg-pink-500 text-white"
            : "text-gray-600 hover:text-pink-500"
        }`}
      >
        English
      </button>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { i18n } = useTranslation();
  const { cartItems } = useCart();
  const { favoriteIds } = useFavorites();
  const currentLanguage = i18n.resolvedLanguage || i18n.language || "fa";

  const cartCount = Array.isArray(cartItems)
    ? cartItems.reduce(
        (total, item) => total + (Number(item.quantity) || 1),
        0
      )
    : 0;
  const favoriteCount = favoriteIds.length;

  const links = [
    { name: i18n.t("navbar.links.home"), path: "/" },
    { name: i18n.t("navbar.links.products"), path: "/products" },
    { name: i18n.t("navbar.links.about"), path: "/about" },
    { name: i18n.t("navbar.links.contact"), path: "/contact" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLanguageChange(language) {
    i18n.changeLanguage(language);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    closeMenu();
  }

  return (
    <header className="sticky top-0 z-50 overflow-x-clip border-b border-pink-200/70 bg-pink-50/80 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:min-h-20 sm:gap-4 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0"
          aria-label={i18n.t("navbar.brandHomeAria")}
        >
          <img
            src={logo}
            alt={i18n.t("navbar.brandName")}
            className="h-10 w-auto max-w-[9.5rem] object-contain sm:h-12 sm:max-w-none lg:h-14"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <LanguageSwitcher
            currentLanguage={currentLanguage}
            onChange={handleLanguageChange}
          />

          <NavLink
            to="/favorites"
            aria-label={i18n.t("navbar.favoritesAria", { count: favoriteCount })}
            className={actionLinkClass}
          >
            <Heart
              aria-hidden="true"
              size={20}
              fill={favoriteCount > 0 ? "currentColor" : "none"}
            />
            {i18n.t("navbar.favorites")}

            {favoriteCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-xs font-bold text-white">
                {favoriteCount}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            className={actionLinkClass}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L21 8H6"
              />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            {i18n.t("navbar.cart")}

            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          <Link
            to="/login"
            className="rounded-full bg-pink-500 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-md"
          >
            {i18n.t("navbar.login")}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 md:hidden">
          <NavLink
            to="/favorites"
            aria-label={i18n.t("navbar.favoritesAria", { count: favoriteCount })}
            onClick={closeMenu}
            className={(navLink) => `${mobileActionLinkClass(navLink)} sm:h-10 sm:w-10`}
          >
            <Heart
              aria-hidden="true"
              size={22}
              fill={favoriteCount > 0 ? "currentColor" : "none"}
            />

            {favoriteCount > 0 && (
                <span className="absolute end-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-xs font-bold text-white">
                {favoriteCount}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            aria-label={i18n.t("navbar.cartAria", { count: cartCount })}
            onClick={closeMenu}
            className={(navLink) => `${mobileActionLinkClass(navLink)} sm:h-10 sm:w-10`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L21 8H6"
              />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>

            {cartCount > 0 && (
              <span className="absolute end-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            aria-label={menuOpen ? i18n.t("navbar.closeMenu") : i18n.t("navbar.openMenu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-800 transition hover:bg-pink-50 hover:text-pink-500 sm:h-10 sm:w-10"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 6 12 12M18 6 6 18"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-pink-100 bg-white px-4 py-4 shadow-lg sm:px-5 sm:py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:gap-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={navLinkClass}
              >
                {link.name}
              </NavLink>
            ))}

            <LanguageSwitcher
              currentLanguage={currentLanguage}
              onChange={handleLanguageChange}
            />

            <Link
              to="/login"
              onClick={closeMenu}
              className="w-full rounded-full bg-pink-500 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-pink-600"
            >
              {i18n.t("navbar.login")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
