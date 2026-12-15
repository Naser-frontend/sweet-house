import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/useCart";

function Checkout() {
  const { t } = useTranslation();
  const { cartItems } = useCart();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "", form: "" }));
    setIsSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) nextErrors.fullName = "checkout.validation.fullNameRequired";
    if (!formData.email.trim()) {
      nextErrors.email = "checkout.validation.emailRequired";
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = "checkout.validation.emailInvalid";
    }
    if (!formData.phone.trim()) nextErrors.phone = "checkout.validation.phoneRequired";
    if (!formData.city.trim()) nextErrors.city = "checkout.validation.cityRequired";
    if (!formData.address.trim()) nextErrors.address = "checkout.validation.addressRequired";

    setErrors(nextErrors);
    setIsSubmitted(Object.keys(nextErrors).length === 0);
  }

  const inputClass = (field) =>
    `mt-2 min-w-0 h-11 w-full rounded-xl border bg-[#fffafc] px-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-pink-100 ${
      errors[field]
        ? "border-red-300 focus:border-red-400"
        : "border-pink-100 focus:border-pink-400"
    }`;

  const deliveryFee = 0;
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const finalTotal = subtotal + deliveryFee;

  return (
    <main className="min-h-[calc(100vh-5rem)] overflow-x-hidden bg-[#fffafc] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
      <div className="mx-auto min-w-0 max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
            {t("checkout.eyebrow")}
          </p>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
            {t("checkout.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            {t("checkout.description")}
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-8">
          <section className="min-w-0 rounded-2xl border border-pink-100 bg-white p-4 shadow-sm sm:p-7 lg:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                {t("checkout.customerStep")}
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-3xl">
                {t("checkout.customerTitle")}
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {t("checkout.customerDescription")}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="checkout-full-name" className="text-sm font-semibold text-[#25191d]">{t("checkout.fields.fullName")}</label>
                  <input id="checkout-full-name" name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" placeholder={t("checkout.placeholders.fullName")} aria-invalid={Boolean(errors.fullName)} className={inputClass("fullName")} />
                  {errors.fullName && <p className="mt-1 text-xs text-red-500">{t(errors.fullName)}</p>}
                </div>

                <div className="min-w-0">
                  <label htmlFor="checkout-email" className="text-sm font-semibold text-[#25191d]">{t("checkout.fields.email")}</label>
                  <input id="checkout-email" name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" placeholder={t("checkout.placeholders.email")} aria-invalid={Boolean(errors.email)} className={inputClass("email")} />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{t(errors.email)}</p>}
                </div>

                <div className="min-w-0">
                  <label htmlFor="checkout-phone" className="text-sm font-semibold text-[#25191d]">{t("checkout.fields.phone")}</label>
                  <input id="checkout-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} autoComplete="tel" placeholder={t("checkout.placeholders.phone")} aria-invalid={Boolean(errors.phone)} className={inputClass("phone")} />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{t(errors.phone)}</p>}
                </div>

                <div className="min-w-0">
                  <label htmlFor="checkout-city" className="text-sm font-semibold text-[#25191d]">{t("checkout.fields.city")}</label>
                  <input id="checkout-city" name="city" value={formData.city} onChange={handleChange} autoComplete="address-level2" placeholder={t("checkout.placeholders.city")} aria-invalid={Boolean(errors.city)} className={inputClass("city")} />
                  {errors.city && <p className="mt-1 text-xs text-red-500">{t(errors.city)}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="text-sm font-semibold text-[#25191d]">{t("checkout.fields.address")}</label>
                <textarea id="checkout-address" name="address" value={formData.address} onChange={handleChange} autoComplete="street-address" placeholder={t("checkout.placeholders.address")} aria-invalid={Boolean(errors.address)} className={`${inputClass("address")} min-h-24 resize-y py-3`} />
                {errors.address && <p className="mt-1 text-xs text-red-500">{t(errors.address)}</p>}
              </div>

              <div>
                <label htmlFor="checkout-notes" className="text-sm font-semibold text-[#25191d]">{t("checkout.fields.notes")} <span className="font-normal text-gray-400">({t("checkout.optional")})</span></label>
                <textarea id="checkout-notes" name="notes" value={formData.notes} onChange={handleChange} placeholder={t("checkout.placeholders.notes")} className={`${inputClass("notes")} min-h-20 resize-y py-3`} />
              </div>

              <button type="submit" className="inline-flex h-12 w-full items-center justify-center rounded-full bg-pink-500 px-6 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg">
                {t("checkout.continue")}
              </button>
              {isSubmitted && <p className="text-center text-sm font-semibold text-green-600">{t("checkout.informationSaved")}</p>}
            </form>
          </section>

          <aside className="min-w-0 rounded-2xl border border-pink-100 bg-gradient-to-br from-[#fff0f5] to-[#ffe0ec] p-4 shadow-sm sm:p-7 lg:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-600">
                {t("checkout.summaryStep")}
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-3xl">
                {t("checkout.summaryTitle")}
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {t("checkout.summaryDescription")}
              </p>
            </div>

            <div className="space-y-4">
              {cartItems.length > 0 ? (
                <div className="space-y-3">
                  {cartItems.map((item) => {
                    const productName = t(`catalog.products.${item.id}.name`, {
                      defaultValue: item.name,
                    });

                    return (
                      <div key={item.id} className="flex min-w-0 items-center gap-2 rounded-xl border border-pink-100 bg-white/80 p-2.5 sm:gap-3 sm:p-3">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-pink-50 sm:h-16 sm:w-16">
                          {item.image ? (
                            <img src={item.image} alt={productName} className="h-full w-full object-cover" />
                          ) : (
                            <span className="flex h-full items-center justify-center text-[10px] text-pink-400">{t("checkout.noImage")}</span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="break-words text-xs font-bold text-[#25191d] sm:text-sm">{productName}</p>
                          <p className="mt-1 text-xs text-gray-500">{t("checkout.quantity", { count: item.quantity })}</p>
                        </div>
                        <p className="shrink-0 text-xs font-bold text-pink-600 sm:text-sm">
                          {t("cart.price", { price: (item.price * item.quantity).toLocaleString() })}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-pink-200 bg-white/70 px-5 py-10 text-center sm:px-8">
                  <p className="text-base font-bold text-[#25191d]">{t("checkout.emptyCartTitle")}</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{t("checkout.emptyCartMessage")}</p>
                </div>
              )}

              <div className="rounded-2xl border border-pink-100 bg-white/80 p-4 text-sm text-gray-600">
                <div className="flex items-center justify-between gap-3">
                  <span className="min-w-0">{t("checkout.subtotal")}</span>
                  <span className="shrink-0 font-semibold text-[#25191d]">{t("cart.price", { price: subtotal.toLocaleString() })}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="min-w-0">{t("checkout.deliveryFee")}</span>
                  <span className="shrink-0 font-semibold text-green-600">{t("cart.deliveryFree")}</span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-pink-100 pt-4 text-base font-bold text-[#25191d]">
                  <span className="min-w-0">{t("checkout.finalTotal")}</span>
                  <span className="shrink-0 text-lg text-pink-600 sm:text-xl">{t("cart.price", { price: finalTotal.toLocaleString() })}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={cartItems.length === 0}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-pink-500 px-6 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-pink-500"
              >
                {t("checkout.placeOrder")}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
