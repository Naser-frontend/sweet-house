import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  House,
  ShoppingBag,
  Info,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import logo from "../assets/logo.png";

function Footer() {
  const { t } = useTranslation();

  const quickLinks = [
    { name: t("footer.links.home"), path: "/", icon: House },
    { name: t("footer.links.products"), path: "/products", icon: ShoppingBag },
    { name: t("footer.links.about"), path: "/about", icon: Info },
    { name: t("footer.links.contact"), path: "/contact", icon: Mail },
  ];

  return (
    <footer className="bg-[#25191d] px-4 pt-12 text-white sm:px-6 sm:pt-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 sm:grid-cols-2 sm:gap-10 sm:pb-10 lg:grid-cols-4 lg:gap-12 lg:pb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex" aria-label="Shakh-e Nabat Home">
              <img
                src={logo}
                alt="Shakh-e Nabat"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400 sm:mt-5">
              Making every moment a little sweeter with delicious cakes,
              cookies, candies, and chocolates made with love.
            </p>

           
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              {t("footer.quickLinks")}
            </h3>

            <div className="mt-4 flex flex-col items-start gap-3 sm:mt-5 sm:gap-4">
              {quickLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-pink-400 rtl:hover:-translate-x-1"
                  >
                    <Icon size={16} />
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              {t("footer.contactUs")}
            </h3>

            <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400 sm:mt-5 sm:gap-4">
              <a
                href="mailto:info@shakhenabat.com"
                className="group flex items-start gap-3 transition hover:text-pink-400"
              >
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-pink-400"
                />
                <span className="min-w-0 break-words">info@shakhenabat.com</span>
              </a>

              <a
                href="tel:+93794490787"
                className="group flex items-start gap-3 transition hover:text-pink-400"
              >
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-pink-400"
                />
                <span className="min-w-0 break-words">+93 794 490 787</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-pink-400"
                />
                <span className="min-w-0 break-words">Herat, Afghanistan</span>
              </div>
            </div>
          </div>

          {/* Shopping Message */}
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              {t("footer.sweetMoments")}
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-400 sm:mt-5">
              Find your favorite treats and make your special moments even
              sweeter.
            </p>

            <Link
              to="/products"
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-pink-500 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-500/20 sm:mt-5"
            >
              {t("footer.shopNow")}
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-2 py-5 text-center sm:flex-row sm:gap-3 sm:py-6 sm:text-start">
          <p className="text-xs leading-6 text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} Shakh-e Nabat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
