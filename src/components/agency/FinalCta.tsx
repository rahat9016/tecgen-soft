import {
  ArrowUpRight,
  Check,
  Facebook,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import ContactForm from "@/src/components/agency/ContactForm";
import Reveal from "@/src/components/agency/Reveal";
import { CONTACT } from "@/src/lib/contact";
import { SOLUTIONS } from "@/src/lib/solutions";

// only what the form needs, so the full catalogue stays out of the client bundle
const products = SOLUTIONS.map(({ slug, name, price }) => ({
  slug,
  name,
  price,
}));

const promises = [
  "শুরুতে বা setup-এর জন্য কোনো টাকা লাগবে না",
  "Website live হওয়ার পর payment শুরু",
  "যেকোনো মাসে cancel",
];

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    href: CONTACT.whatsappHref,
    accent: "bg-emerald-500 text-white",
  },
  {
    icon: Phone,
    label: "Call",
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
    accent: "bg-white/15 text-white",
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    accent: "bg-white/15 text-white",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "Message our Page",
    href: CONTACT.facebookHref,
    accent: "bg-white/15 text-white",
  },
];

export default function FinalCta() {
  return (
    <section
      id="contact"
      className="relative overflow-x-clip py-10 sm:py-16 md:py-24"
    >
      <div className="pointer-events-none absolute top-1/4 -left-32 size-[30rem] rounded-full bg-[#3D2EF9]/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 size-[28rem] rounded-full bg-white/[0.05] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
        <Reveal>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-neutral-200">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Get Started
          </span>
          <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            <span className="bg-linear-to-r from-indigo-300 via-[#8F87FF] to-indigo-400 bg-clip-text text-transparent">
              মাত্র ১ দিনে
            </span>{" "}
            আপনার ওয়েবসাইট চালু করুন
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-neutral-300">
            দেরি না করে এখনই আপনার তথ্য দিন এবং ১ কার্যদিবসের মধ্যে আপনার বিজনেস
            ওয়েবসাইট চালু করুন।
          </p>

          <ul className="mt-6 space-y-2.5">
            {promises.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm text-neutral-200"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <Check className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-7 text-xs font-semibold sm:mt-9 tracking-wide text-neutral-500 uppercase">
            অথবা সরাসরি কথা বলুন
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {channels.map(({ icon: Icon, label, value, href, accent }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="glass group flex items-center gap-3 rounded-2xl p-3.5 transition hover:border-white/25 hover:bg-white/[0.1]"
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${accent}`}
                >
                  <Icon className="size-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] tracking-wide text-indigo-200 uppercase">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-semibold text-white">
                    {value}
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-indigo-200 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm products={products} />
        </Reveal>
      </div>
    </section>
  );
}
