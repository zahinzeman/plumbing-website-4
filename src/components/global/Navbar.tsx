"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";

export function Navbar({ solidInitial = false }: { solidInitial?: boolean }) {
  const [scrolled, setScrolled] = useState(solidInitial);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (solidInitial) return;
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solidInitial]);

  const resolveHref = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  const isWhite = scrolled || mobileOpen;

  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0.001, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.8, bounce: 0, delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-250 ${
        isWhite
          ? "bg-white shadow-[0_1px_0_rgba(17,17,17,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1300px] items-center justify-between px-[20px] py-[12px] min-[810px]:px-[30px]">
        {/* Left: PlumbFix SVG Logo 150x31 */}
        <Link href="/" className="shrink-0" aria-label={`${SITE_CONTENT.brandName} Home`}>
          <Image
            src={SITE_CONTENT.logo.src}
            alt={SITE_CONTENT.logo.alt}
            width={150}
            height={31}
            priority
            className="h-[31px] w-[150px] object-contain"
          />
        </Link>

        {/* Center links (desktop >=810px) */}
        <nav aria-label="Primary" className="hidden min-[810px]:flex items-center gap-6">
          {SITE_CONTENT.nav.links.map((link) => (
            <a
              key={link.label}
              href={resolveHref(link.href)}
              className="font-pf-ui text-[16px] leading-[19.2px] font-medium tracking-[-0.16px] text-[#111111]/70 transition-colors duration-200 hover:text-[#111111]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Contact us button */}
        <div className="hidden min-[810px]:block">
          <a
            href={resolveHref(SITE_CONTENT.nav.ctaHref)}
            className="group inline-flex items-center gap-3 rounded-[12px] bg-[#2078E8] p-[8px_8px_8px_16px] font-pf-ui text-[14px] leading-[22.4px] font-medium text-white transition-colors duration-200 hover:bg-[#172A46]"
          >
            <span>{SITE_CONTENT.nav.ctaLabel}</span>
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] bg-white text-[#2078E8] transition-colors duration-200 group-hover:text-[#172A46]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-[#111111] hover:bg-black/5 min-[810px]:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
            className="overflow-hidden border-t border-[#111111]/10 bg-white px-5 pb-5 pt-3 shadow-lg min-[810px]:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {SITE_CONTENT.nav.links.map((link) => (
                <a
                  key={link.label}
                  href={resolveHref(link.href)}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 font-pf-ui text-[16px] font-medium text-[#111111]/80 hover:text-[#111111]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href={resolveHref(SITE_CONTENT.nav.ctaHref)}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-between rounded-[12px] bg-[#2078E8] p-[8px_8px_8px_16px] font-pf-ui text-[14px] font-medium text-white"
            >
              <span>{SITE_CONTENT.nav.ctaLabel}</span>
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] bg-white text-[#2078E8]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
