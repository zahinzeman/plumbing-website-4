"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function BenefitsSection() {
  const { benefits } = SITE_CONTENT;

  return (
    <section className="w-full overflow-hidden bg-[#061D13] px-[20px] pt-[60px] pb-[80px] min-[810px]:px-[30px] min-[810px]:pb-[120px]">
      <div className="container-1280">
        {/* Top 3-Column Row */}
        <RevealBox
          y={55}
          className="grid grid-cols-1 gap-10 min-[810px]:grid-cols-3 min-[1200px]:gap-[80px]"
        >
          {benefits.topItems.map((item) => (
            <div key={item.title} className="max-w-[372px]">
              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#1A3127]">
                <Image
                  src={item.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              </div>

              <h3 className="mt-5 font-mc-display text-[24px] leading-[28.8px] font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-2 font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#C2C2C2]">
                {item.text}
              </p>
            </div>
          ))}
        </RevealBox>

        {/* Subtle divider */}
        <div
          aria-hidden="true"
          className="my-14 h-[1px] w-full bg-white/[0.08]"
        />

        {/* Bottom 2 Columns */}
        <div className="flex flex-col items-center justify-between gap-14 min-[1200px]:flex-row min-[1200px]:items-start">
          {/* Left: Two overlapping photos (371x388 each; scaled 80% on mobile) */}
          <RevealBox
            x={-129}
            y={-193}
            className="relative h-[440px] w-full max-w-[460px] origin-top-left scale-80 min-[810px]:h-[558px] min-[810px]:max-w-[571px] min-[810px]:scale-100"
          >
            <div className="relative h-[388px] w-[371px] overflow-hidden rounded-[20px]">
              <Image
                src={benefits.backPhoto.src}
                alt={benefits.backPhoto.alt}
                fill
                sizes="371px"
                className="object-cover"
              />
            </div>

            <div className="absolute left-[200px] top-[170px] h-[388px] w-[371px] overflow-hidden rounded-[20px] shadow-2xl">
              <Image
                src={benefits.frontPhoto.src}
                alt={benefits.frontPhoto.alt}
                fill
                sizes="371px"
                className="object-cover"
              />
            </div>
          </RevealBox>

          {/* Right: 629px */}
          <RevealBox y={170} className="w-full min-[1200px]:w-[629px]">
            <SectionTag dark>{benefits.tag}</SectionTag>

            <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-white min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
              {benefits.heading}
            </h2>

            <p className="mt-5 font-mc-body text-[18px] leading-[24px] font-normal text-[#C2C2C2] min-[810px]:text-[20px] min-[810px]:leading-[26px]">
              {benefits.paragraph}
            </p>

            <div className="mt-7">
              <MasterCareButton
                label={benefits.ctaLabel}
                href={benefits.ctaHref}
                variant="lime"
              />
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              {benefits.checks.map((chk) => (
                <li
                  key={chk}
                  className="flex items-center gap-2 font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#C2C2C2]"
                >
                  <Check className="h-4 w-4 text-[#DFFFA3]" aria-hidden="true" />
                  <span>{chk}</span>
                </li>
              ))}
            </ul>

            {/* Certified Technicians Card (#1A3127, 629x113) */}
            <div className="mt-8 flex flex-col justify-between gap-4 rounded-[16px] bg-[#1A3127] p-5 min-[810px]:h-[113px] min-[810px]:flex-row min-[810px]:items-center">
              <div className="min-w-0 flex-1">
                <h3 className="font-mc-body text-[20px] leading-[24px] font-medium text-white">
                  {benefits.certifiedCard.title}
                </h3>
                <p className="mt-1 truncate font-mc-body text-[16px] leading-[22px] text-[#C2C2C2] min-[810px]:text-[18px]">
                  {benefits.certifiedCard.text}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-5">
                <span
                  aria-hidden="true"
                  className="hidden h-14 w-[1px] bg-white/15 min-[810px]:block"
                />
                <Image
                  src={benefits.certifiedCard.badgeSrc}
                  alt={benefits.certifiedCard.badgeAlt}
                  width={103}
                  height={52}
                  className="h-[52px] w-[103px] object-contain"
                />
              </div>
            </div>
          </RevealBox>
        </div>
      </div>
    </section>
  );
}
