"use client";

import Image from "next/image";
import { Check, Phone, Send } from "lucide-react";
import { CONTACT, SITE_CONTENT } from "@/content/site";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function PartnerSection() {
  const { partner } = SITE_CONTENT;

  return (
    <section className="w-full overflow-hidden bg-white px-[20px] py-[40px] min-[810px]:px-[30px] min-[810px]:py-[60px]">
      <div className="container-1280 flex flex-col items-center justify-between gap-12 min-[1200px]:flex-row min-[1200px]:gap-[62px]">
        {/* Left: Photo 589x599 */}
        <RevealBox
          x={-243}
          y={0}
          className="relative h-[420px] w-full shrink-0 overflow-hidden rounded-[16px] bg-slate-100 min-[810px]:h-[599px] min-[1200px]:w-[589px]"
        >
          <Image
            src={partner.image}
            alt={partner.imageAlt}
            fill
            sizes="(max-width: 1199px) 100vw, 589px"
            className="object-cover"
          />
        </RevealBox>

        {/* Right: 629px */}
        <RevealBox x={243} y={0} className="w-full min-[1200px]:w-[629px]">
          <SectionTag>{partner.tag}</SectionTag>

          <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {partner.heading}
          </h2>

          <p className="mt-4 font-mc-body text-[18px] leading-[24px] font-normal text-[#3E3E3E] min-[810px]:text-[20px] min-[810px]:leading-[26px]">
            {partner.paragraph}
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2.5">
            {partner.checks.map((c) => (
              <li
                key={c}
                className="flex items-center gap-2 font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#061D13]"
              >
                <Check className="h-4 w-4 text-[#061D13]" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <MasterCareButton
              label={partner.ctaLabel}
              href={partner.ctaHref}
              variant="lime"
            />
          </div>

          <div className="mt-8 border-t border-[#E6E6E6] pt-6">
            <p className="font-mc-body text-[18px] font-medium text-[#061D13] min-[810px]:text-[20px]">
              {partner.applyLabel}
            </p>

            <div className="mt-4 flex flex-col gap-3">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-3 font-mc-display text-[24px] leading-[1.2] font-semibold text-[#061D13] transition-opacity hover:opacity-75 min-[810px]:text-[32px] min-[810px]:leading-[38.4px]"
              >
                <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center gap-3 font-mc-display text-[24px] leading-[1.2] font-semibold text-[#061D13] transition-opacity hover:opacity-75 min-[810px]:text-[32px] min-[810px]:leading-[38.4px]"
              >
                <Send className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
          </div>
        </RevealBox>
      </div>
    </section>
  );
}
