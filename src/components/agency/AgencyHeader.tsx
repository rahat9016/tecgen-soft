"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Cookies from "js-cookie";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { LayoutDashboard, LogIn, Menu, MessageCircle, X } from "lucide-react";
import logo from "@/public/tecgen-logo.png";
import { authKey, refreshTokenKey } from "@/src/constants/auth/storageKey";

// Form libraries load only when someone opens the popup.
const LoginModal = dynamic(
  () => import("@/src/components/auth/LoginModal/LoginModal"),
  { ssr: false }
);

const noSubscribe = () => () => {};
const hasSession = () =>
  !!Cookies.get(authKey) || !!Cookies.get(refreshTokenKey);

const navLinks = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/#work", label: "Our Work" },
  { href: "/#solutions", label: "Pricing" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

/** `overlay`: start fully transparent over a dark hero and turn into glass once the page scrolls. */
export default function AgencyHeader({
  overlay = false,
}: {
  overlay?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  // Mounted on first open and kept, so the close animation still plays.
  const [loginMounted, setLoginMounted] = useState(false);
  // Signed in already: the button goes straight to the admin panel.
  const signedIn = useSyncExternalStore(noSubscribe, hasSession, () => false);

  const openLogin = () => {
    setOpen(false);
    setLoginMounted(true);
    setLoginOpen(true);
  };
  const solid = !overlay || scrolled || open;

  // switch to the glass bar once content starts sliding underneath
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3">
      {/* same container as the page sections, so the bar lines up with their edges */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex h-14 items-center justify-between rounded-2xl border pr-2 pl-4 transition-all duration-300 sm:pl-5 ${
            !solid
              ? "border-transparent"
              : overlay
                ? "glass-strong bg-black/60"
                : "glass-strong bg-black/85"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Image
              src={logo}
              alt="Tecgen Soft"
              loading="eager"
              className="h-8 w-auto object-contain"
            />
            <span className="text-lg font-bold whitespace-nowrap">
              <span className="text-white">Tecgen</span>{" "}
              <span className="text-[#8F87FF]">Soft</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap text-neutral-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {signedIn ? (
              <Link
                href="/admin"
                className="hidden h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-medium whitespace-nowrap text-neutral-200 transition hover:bg-white/10 hover:text-white md:inline-flex"
              >
                <LayoutDashboard className="size-4" />
                Dashboard
              </Link>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                className="hidden h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-medium whitespace-nowrap text-neutral-200 transition hover:bg-white/10 hover:text-white md:inline-flex"
              >
                <LogIn className="size-4" />
                Log in
              </button>
            )}
            <Link
              href="/#contact"
              className="hidden h-10 items-center gap-1.5 rounded-xl bg-white px-5 text-sm font-medium whitespace-nowrap text-[#0a0a0a] shadow-[0_10px_30px_-10px_rgba(255,255,255,0.45)] transition hover:bg-neutral-200 md:inline-flex"
            >
              <MessageCircle className="size-4" />
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="agency-mobile-nav"
              className="inline-flex size-10 items-center justify-center rounded-xl text-neutral-200 transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="agency-mobile-nav"
            aria-label="Main"
            className="glass-strong mt-2 rounded-2xl bg-black/75 p-2 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-200 transition hover:bg-white/[0.08] hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-1 border-t border-white/10 pt-1">
                {signedIn ? (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-200 transition hover:bg-white/[0.08] hover:text-white"
                  >
                    <LayoutDashboard className="size-4" />
                    Dashboard
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={openLogin}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-neutral-200 transition hover:bg-white/[0.08] hover:text-white"
                  >
                    <LogIn className="size-4" />
                    Log in
                  </button>
                )}
              </li>
            </ul>
          </nav>
        )}
      </div>

      {loginMounted && (
        <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />
      )}
    </header>
  );
}
