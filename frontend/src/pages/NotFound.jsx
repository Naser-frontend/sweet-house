import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import missingPageImage from "../assets/image/about/logimg.png";

function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-x-hidden bg-[#fffafc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <section className="w-full max-w-2xl rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#ffeaf2] to-[#ffd1e3] px-6 py-12 text-center shadow-[0_18px_45px_rgba(236,72,153,0.12)] sm:px-10 sm:py-16">
        <div className="mx-auto flex h-32 w-full max-w-xs items-center justify-center sm:h-40">
          <img
            src={missingPageImage}
            alt="Strawberry cupcake"
            className="h-full w-full object-contain drop-shadow-xl"
          />
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
          Shakh-e Nabat
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#25191d] sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
          This sweet page seems to have gone missing. Let&apos;s take you back home.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-3 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg"
        >
          <ArrowLeft size={17} aria-hidden="true" className="rtl:rotate-180" />
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default NotFound;
