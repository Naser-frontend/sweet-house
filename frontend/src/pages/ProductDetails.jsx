import { useState } from "react";
import { BadgeCheck, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/useCart";
import products from "../data/products";

function ProductDetails() {
  const { t } = useTranslation();
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((item) => item.id === productId);
  const getProductName = (item) =>
    t(`catalog.products.${item.id}.name`, { defaultValue: item.name });
  const getProductDescription = (item) =>
    t(`catalog.products.${item.id}.description`, { defaultValue: item.description });

  if (!product) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#fffafc] px-4 py-16">
        <div className="max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold text-gray-900">{t("productDetails.notFoundTitle")}</h1>
          <p className="mt-3 leading-7 text-gray-500">{t("productDetails.notFoundMessage")}</p>
          <Link to="/products" className="mt-7 inline-flex rounded-full bg-pink-500 px-7 py-3 font-semibold text-white transition hover:bg-pink-600">{t("productDetails.browseProducts")}</Link>
        </div>
      </main>
    );
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  function addProductToCart() {
    addToCart({
      ...product,
      name: getProductName(product),
      description: getProductDescription(product),
      quantity,
    });
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fffafc] px-3 py-7 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="transition hover:text-pink-500">{t("productDetails.breadcrumbHome")}</Link><span>/</span>
          <Link to="/products" className="transition hover:text-pink-500">{t("productDetails.breadcrumbProducts")}</Link><span>/</span>
          <span className="min-w-0 break-words font-medium text-pink-600">{getProductName(product)}</span>
        </nav>

        <section className="grid min-w-0 grid-cols-1 gap-6 rounded-3xl border border-pink-100 bg-white p-3 shadow-sm sm:gap-7 sm:p-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:p-8">
          <div className="relative h-72 min-w-0 overflow-hidden rounded-2xl bg-pink-50 sm:h-[380px] lg:h-auto lg:min-h-[440px]">
            <img src={product.image} alt={getProductName(product)} className="absolute inset-0 h-full w-full object-contain p-3 sm:p-5" />
            <span className="absolute start-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-pink-600 shadow-sm">{t(`catalog.categories.${product.category.toLowerCase()}`)}</span>
          </div>
          <div className="flex flex-col justify-center py-2 lg:py-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">{t("productDetails.collectionLabel")}</p>
            <h1 className="mt-2 break-words text-2xl font-extrabold leading-tight text-[#25191d] sm:text-4xl">{getProductName(product)}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2" aria-label={t("productDetails.rating", { rating: "5.0", count: 12 })}><span aria-hidden="true" className="text-base tracking-wide text-amber-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span><span className="text-sm text-gray-500">{t("productDetails.rating", { rating: "5.0", count: 12 })}</span></div>
            <p className="mt-4 text-2xl font-extrabold text-pink-600">{t("productDetails.price", { price: product.price.toLocaleString() })}</p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-gray-600">{getProductDescription(product)}</p>
            <div className="my-6 border-t border-pink-100" />
            <div className="flex flex-wrap items-center gap-3 sm:gap-4"><p className="text-sm font-bold text-gray-900">{t("productDetails.quantity")}</p><div className="flex w-fit items-center overflow-hidden rounded-full border border-pink-100">
              <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} disabled={quantity <= 1} aria-label={t("productDetails.decreaseQuantity")} className="flex h-10 w-10 items-center justify-center text-gray-700 transition hover:bg-pink-50 hover:text-pink-600 disabled:cursor-not-allowed disabled:opacity-40"><Minus size={17} /></button>
              <span className="flex h-10 w-12 items-center justify-center border-x border-pink-100 text-sm font-bold text-gray-900">{quantity}</span>
              <button type="button" onClick={() => setQuantity((current) => current + 1)} aria-label={t("productDetails.increaseQuantity")} className="flex h-10 w-10 items-center justify-center text-gray-700 transition hover:bg-pink-50 hover:text-pink-600"><Plus size={17} /></button>
            </div></div>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-pink-50 px-4 py-3"><span className="text-sm font-medium text-gray-600">{t("productDetails.totalPrice")}</span><span className="text-lg font-extrabold text-pink-600">{t("productDetails.price", { price: (product.price * quantity).toLocaleString() })}</span></div>
            <button type="button" onClick={addProductToCart} className="mt-5 w-full rounded-full bg-pink-500 px-6 py-3.5 font-bold text-white shadow-sm transition hover:bg-pink-600 hover:shadow-md">{t("productDetails.addToCart")}</button>
            <div className="mt-6 grid grid-cols-3 border-t border-pink-100 pt-5 text-center text-[9px] font-medium leading-4 text-gray-500 sm:text-xs">
              <div className="flex flex-col items-center gap-2"><BadgeCheck size={17} className="text-pink-500" />{t("productDetails.freshIngredients")}</div>
              <div className="flex flex-col items-center gap-2 border-x border-pink-100"><Truck size={17} className="text-pink-500" />{t("productDetails.fastDelivery")}</div>
              <div className="flex flex-col items-center gap-2"><ShieldCheck size={17} className="text-pink-500" />{t("productDetails.securePayment")}</div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && <section className="mt-12 sm:mt-14"><div className="mb-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">{t("productDetails.relatedEyebrow")}</p><h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">{t("productDetails.relatedTitle")}</h2></div><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedProducts.map((item) => <Link key={item.id} to={`/products/${item.id}`} className="group min-w-0 overflow-hidden rounded-2xl border border-pink-50 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"><div className="h-44 overflow-hidden bg-pink-50 sm:h-48"><img src={item.image} alt={getProductName(item)} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div><div className="flex min-w-0 items-center justify-between gap-3 p-4"><div className="min-w-0"><h3 className="truncate font-bold text-gray-900 transition group-hover:text-pink-600">{getProductName(item)}</h3><p className="mt-1 text-sm text-gray-500">{t(`catalog.categories.${item.category.toLowerCase()}`)}</p></div><span className="shrink-0 font-extrabold text-pink-600">{t("productDetails.price", { price: item.price.toLocaleString() })}</span></div></Link>)}</div></section>}
      </div>
    </main>
  );
}

export default ProductDetails;
