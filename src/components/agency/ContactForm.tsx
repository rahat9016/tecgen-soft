"use client";

import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import {
  Check,
  Hotel,
  Send,
  Shirt,
  Smartphone,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import { CONTACT } from "@/src/lib/contact";

export type ContactProduct = { slug: string; name: string; price: string };

const productStyle: Record<string, { icon: LucideIcon; accent: string }> = {
  "hotel-booking": {
    icon: Hotel,
    accent: "from-sky-400/20 to-blue-600/20 text-sky-200",
  },
  "gadget-ecommerce": {
    icon: Smartphone,
    accent: "from-indigo-400/20 to-[#3D2EF9]/20 text-indigo-200",
  },
  ecommerce: {
    icon: Shirt,
    accent: "from-pink-400/20 to-rose-500/20 text-pink-200",
  },
  "turf-booking": {
    icon: Trophy,
    accent: "from-emerald-400/20 to-green-600/20 text-emerald-200",
  },
};
const OTHER = "অন্য কিছু";

const emptyForm = {
  name: "",
  phone: "",
  business: "",
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-white/35 transition outline-none [color-scheme:dark] focus:border-indigo-300/60 focus:bg-white/[0.08] focus:ring-4 focus:ring-indigo-400/15";

/** Lead form — nothing is stored; it drafts a WhatsApp message to Tecgen Soft. */
export default function ContactForm({
  products,
}: {
  products: ContactProduct[];
}) {
  const [form, setForm] = useState(emptyForm);

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));
  const selected = products.find((p) => p.name === form.business);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return void toast.error("আপনার নাম লিখুন।");
    if (form.phone.replace(/\D/g, "").length < 11)
      return void toast.error("সঠিক ফোন নম্বর দিন (যেমন 01XXXXXXXXX)।");

    const text = [
      "Hello Tecgen Soft! আমি subscription নিয়ে কথা বলতে চাই।\n",
      `নাম: ${form.name.trim()}`,
      `ফোন: ${form.phone.trim()}`,
      form.business &&
        `যে product চাই: ${form.business}${selected ? ` (${selected.price}/মাস)` : ""}`,
      form.message.trim() && `বিস্তারিত: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    toast.success("WhatsApp-এ আপনার message তৈরি হয়েছে — Send চাপুন।");
    setForm(emptyForm);
  };

  return (
    <div id="contact-form" className="glass-strong rounded-3xl p-5 sm:p-8">
      <form onSubmit={handleSubmit} noValidate>
        <h3 className="text-xl font-bold text-white">Subscription শুরু করুন</h3>
        <p className="mt-1 text-sm text-neutral-400">
          তথ্য দিন — WhatsApp-এ সরাসরি আমাদের কাছে পৌঁছাবে।
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-neutral-200">
              আপনার নাম <span className="text-rose-400">*</span>
            </span>
            <input
              name="name"
              value={form.name}
              onChange={(e) => update("name")(e.target.value)}
              placeholder="যেমন: রাহাত হোসেন"
              autoComplete="name"
              required
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-neutral-200">
              ফোন নম্বর <span className="text-rose-400">*</span>
            </span>
            <input
              name="phone"
              value={form.phone}
              onChange={(e) => update("phone")(e.target.value)}
              placeholder="01XXXXXXXXX"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              className={inputClass}
            />
          </label>
        </div>

        <fieldset className="mt-5">
          <legend className="mb-2 text-xs font-semibold text-neutral-200">
            কোন product চান?
          </legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {products.map(({ slug, name, price }) => {
              const { icon: Icon, accent } =
                productStyle[slug] ?? productStyle.ecommerce;
              const active = form.business === name;
              return (
                <button
                  key={slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update("business")(active ? "" : name)}
                  className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-indigo-300/60 bg-indigo-500/15 ring-1 ring-indigo-300/30"
                      : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]"
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-linear-to-br ${accent}`}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm leading-snug font-semibold text-white">
                      {name}
                    </span>
                    <span className="block text-xs text-neutral-400">
                      <span className="font-semibold text-indigo-300">
                        {price}
                      </span>
                      /মাস
                    </span>
                  </span>
                  {active && (
                    <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-[#3D2EF9] text-white ring-2 ring-[#0a0a0a]">
                      <Check className="size-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-pressed={form.business === OTHER}
            onClick={() =>
              update("business")(form.business === OTHER ? "" : OTHER)
            }
            className={`mt-2.5 w-full rounded-xl border border-dashed px-3 py-2 text-sm transition ${
              form.business === OTHER
                ? "border-indigo-300/60 bg-indigo-500/15 text-white"
                : "border-white/15 text-neutral-400 hover:border-white/30 hover:text-white"
            }`}
          >
            অন্য কিছু দরকার
          </button>
        </fieldset>

        <label className="mt-5 block">
          <span className="mb-1.5 block text-xs font-semibold text-neutral-200">
            আর কিছু জানাতে চান?{" "}
            <span className="font-normal text-neutral-500">(optional)</span>
          </span>
          <textarea
            name="message"
            value={form.message}
            onChange={(e) => update("message")(e.target.value)}
            rows={3}
            placeholder="যেমন: business-এর নাম, domain আছে কি না, বিশেষ কোনো feature..."
            className={`${inputClass} resize-none`}
          />
        </label>

        <button
          type="submit"
          className="group mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_14px_32px_-10px_rgba(16,185,129,0.7)] transition hover:-translate-y-0.5 hover:bg-emerald-600"
        >
          <Send className="size-4 transition group-hover:translate-x-0.5" />
          WhatsApp-এ পাঠান
        </button>
        <p className="mt-3 text-center text-xs text-neutral-500">
          আপনার তথ্য শুধু আপনার সাথে যোগাযোগের জন্য ব্যবহার হবে।
        </p>
      </form>
    </div>
  );
}
