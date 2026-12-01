"use client";

import { useSyncExternalStore, useState } from "react";
import Image from "next/image";
import { Phone, X } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";

const STORAGE_KEY = "plumbfix_call_widget_hidden";
const emptySubscribe = () => () => {};

export function FloatingCallWidget() {
  const storedHidden = useSyncExternalStore(
    emptySubscribe,
    () => {
      try {
        return sessionStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    },
    () => false
  );

  const [dismissed, setDismissed] = useState(false);

  if (storedHidden || dismissed) return null;

  function handleDismiss(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setDismissed(true);
  }

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Close button (top-left on desktop pill) */}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Hide call widget"
        className="absolute -left-2 -top-2 z-20 hidden h-6 w-6 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111]/70 shadow-sm transition hover:text-[#111111] min-[810px]:flex"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      {/* Desktop/Tablet Full Pill (211x54) & Mobile 56px Circle */}
      <a
        href={SITE_CONTENT.floatingWidget.href}
        aria-label={`${SITE_CONTENT.floatingWidget.title} — ${SITE_CONTENT.floatingWidget.subtitle}`}
        className="group relative flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#2078E8] shadow-[0_10px_28px_rgba(17,17,17,0.18)] transition-all duration-200 hover:-translate-y-[2px] min-[810px]:h-[54px] min-[810px]:w-[211px] min-[810px]:justify-between min-[810px]:gap-[10px] min-[810px]:border min-[810px]:border-[#111111]/10 min-[810px]:bg-white min-[810px]:p-[6px] min-[810px]:shadow-[0_10px_28px_rgba(17,17,17,0.12)] min-[810px]:hover:shadow-[0_14px_34px_rgba(17,17,17,0.18)]"
      >
        {/* Mobile icon only */}
        <Phone
          className="h-5 w-5 fill-current text-white min-[810px]:hidden"
          aria-hidden="true"
        />

        {/* Desktop Avatar + Text */}
        <div className="hidden min-[810px]:flex items-center gap-[10px] min-w-0">
          <div className="relative h-10 w-10 shrink-0">
            <Image
              src={SITE_CONTENT.floatingWidget.avatar}
              alt="24/7 On-call plumber"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white bg-[#4ADE80]"
            />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="font-mc-body text-[14px] leading-[1.15] font-normal text-[#111111]">
              {SITE_CONTENT.floatingWidget.title}
            </span>
            <span className="font-mc-body text-[13px] leading-[1.15] font-normal text-[#111111]/70">
              {SITE_CONTENT.floatingWidget.subtitle}
            </span>
          </div>
        </div>

        {/* Desktop Blue Circle + Pulsing Ring */}
        <div className="relative hidden h-10 w-10 shrink-0 items-center justify-center min-[810px]:flex">
          <span
            aria-hidden="true"
            className="pf-pulse-ring pointer-events-none absolute -inset-3 rounded-full bg-[#2078E8]"
          />
          <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#2078E8] text-white">
            <Phone className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
          </span>
        </div>
      </a>
    </div>
  );
}
