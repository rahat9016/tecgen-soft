import { Facebook, Linkedin, MessageCircle } from "lucide-react";

/** Plain share links — no SDKs or client JS. `url` must be absolute. */
export default function BlogShareLinks({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const u = encodeURIComponent(url);
  const links = [
    {
      icon: Facebook,
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-neutral-500">Share:</span>
      {links.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${label}`}
          className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neutral-300 transition hover:-translate-y-0.5 hover:border-transparent hover:bg-[#3D2EF9] hover:text-white"
        >
          <Icon className="size-4" />
        </a>
      ))}
    </div>
  );
}
