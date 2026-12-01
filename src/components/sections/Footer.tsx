"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Send } from "lucide-react";
import { CONTACT, SITE_CONTENT } from "@/content/site";
import { TextRollLink } from "@/components/ui/MasterCareButton";
import { RevealBox } from "@/components/ui/SectionPrimitives";

const emptySubscribe = () => () => {};

export function Footer() {
  const { footer, logo, brandName } = SITE_CONTENT;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Subscription failed");
      }
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Subscription failed.");
    }
  }

  return (
    <footer className="w-full bg-white px-[20px] pt-[60px] pb-[24px] min-[810px]:px-[73px]">
      <div className="mx-auto max-w-[1294px]">
        <div className="grid grid-cols-1 gap-12 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-[320px_1fr]">
          {/* Left Column (320px) */}
          <RevealBox y={50} className="max-w-[320px]">
            <Link href="/" className="inline-block">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={150}
                height={31}
                className="h-[31px] w-[150px] object-contain"
              />
            </Link>

            <p className="mt-4 font-mc-body text-[16px] leading-[22.4px] font-normal text-[#6F6F6F]">
              {footer.blurb}
            </p>

            <p className="mt-6 font-mc-body text-[14px] font-medium text-[#6F6F6F]">
              {footer.officeLabel}
            </p>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block font-mc-body text-[16px] leading-[22px] font-medium text-[#061D13] hover:underline"
            >
              {CONTACT.address}
            </a>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2.5 font-mc-body text-[16px] font-medium text-[#061D13] hover:opacity-75"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center gap-2.5 font-mc-body text-[16px] font-medium text-[#061D13] hover:opacity-75"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
          </RevealBox>

          {/* Right Area: Services + Quick Links + Newsletter */}
          <div className="flex flex-col gap-12 min-[1200px]:pl-24">
            <div className="grid grid-cols-1 gap-10 min-[640px]:grid-cols-2">
              <RevealBox y={50} delay={0.08}>
                <h3 className="font-mc-display text-[20px] font-semibold text-[#061D13]">
                  {footer.ourServiceHeading}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {footer.serviceLinks.map((item) => (
                    <li key={item.label}>
                      <TextRollLink
                        label={item.label}
                        href={item.href}
                        className="text-[16px] text-[#061D13]"
                      />
                    </li>
                  ))}
                </ul>
              </RevealBox>

              <RevealBox y={50} delay={0.14}>
                <h3 className="font-mc-display text-[20px] font-semibold text-[#061D13]">
                  {footer.quickLinksHeading}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {footer.quickLinks.map((item) => (
                    <li key={item.label}>
                      <TextRollLink
                        label={item.label}
                        href={item.href}
                        className="text-[16px] text-[#061D13]"
                      />
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-4 text-[#061D13]">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="transition-opacity hover:opacity-70"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="transition-opacity hover:opacity-70"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="transition-opacity hover:opacity-70"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                      <path d="m10 15 5-3-5-3z" />
                    </svg>
                  </a>
                </div>
              </RevealBox>
            </div>

            {/* Newsletter */}
            <RevealBox y={50} delay={0.2} className="max-w-[520px]">
              <h3 className="font-mc-display text-[24px] leading-[28.8px] font-semibold text-[#061D13]">
                {footer.newsletterHeading}
              </h3>
              <p className="mt-2 font-mc-body text-[16px] leading-[22.4px] text-[#6F6F6F]">
                {footer.newsletterSub}
              </p>

              <form
                onSubmit={handleSubscribe}
                noValidate
                className="mt-4 flex flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="footer-newsletter-email" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={footer.newsletterPlaceholder}
                  className="h-[48px] flex-1 rounded-[10px] border border-[#E6E6E6] bg-white px-4 font-mc-body text-[15px] text-[#061D13] placeholder:text-[#6F6F6F] focus:border-[#061D13] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="h-[48px] shrink-0 rounded-[10px] bg-[#0B0B0B] px-[14px] py-3 font-mc-body text-[16px] font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : footer.newsletterButton}
                </button>
              </form>

              {status === "success" ? (
                <p role="status" className="mt-2 text-sm font-medium text-[#061D13]">
                  {footer.newsletterSuccess}
                </p>
              ) : null}
              {status === "error" ? (
                <p role="alert" className="mt-2 text-sm font-medium text-red-600">
                  {errorMsg}
                </p>
              ) : null}
            </RevealBox>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          aria-hidden="true"
          className="mt-14 mb-6 h-[1px] w-full bg-[#EEEEEE]"
        />

        <RevealBox
          y={26}
          className="flex flex-col items-start justify-between gap-4 min-[810px]:flex-row min-[810px]:items-center"
        >
          <p className="font-mc-body text-[14px] text-[#061D13]">
            © {year} {brandName}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 font-mc-body text-[14px] text-[#061D13]">
            <Link href={footer.privacyHref} className="hover:underline">
              {footer.privacyLabel}
            </Link>
            <Link href={footer.termsHref} className="hover:underline">
              {footer.termsLabel}
            </Link>
          </div>
        </RevealBox>
      </div>
    </footer>
  );
}
