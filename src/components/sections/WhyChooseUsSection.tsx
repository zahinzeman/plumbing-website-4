"use client";

import Image from "next/image";
import { SITE_CONTENT } from "@/content/site";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function WhyChooseUsSection() {
  const { whyChooseUs } = SITE_CONTENT;

  return (
    <section className="w-full bg-white px-[20px] py-[40px] min-[810px]:px-[30px] min-[810px]:py-[60px]">
      <div className="container-1280 flex flex-col justify-between gap-12 min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:gap-[70px]">
        {/* Left Sticky Column (605px) */}
        <RevealBox
          y={105}
          className="w-full min-[1200px]:sticky min-[1200px]:top-[20px] min-[1200px]:w-[605px]"
        >
          <SectionTag>{whyChooseUs.tag}</SectionTag>

          <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {whyChooseUs.heading}
          </h2>

          <div className="mt-8">
            <MasterCareButton
              label={whyChooseUs.ctaLabel}
              href={whyChooseUs.ctaHref}
              variant="lime"
            />
          </div>
        </RevealBox>

        {/* Right Sticky-Stacking Cards (605px) */}
        <RevealBox
          y={78}
          className="flex w-full flex-col gap-6 min-[1200px]:w-[605px] min-[1200px]:gap-0"
        >
          {whyChooseUs.cards.map((card, idx) => (
            <div
              key={card.title}
              style={{ zIndex: idx + 1 }}
              className="flex flex-col justify-between gap-6 border-b border-[#E6E6E6] bg-white py-6 min-[810px]:h-[274px] min-[810px]:flex-row min-[810px]:items-center min-[810px]:py-0 min-[810px]:pl-[30px] min-[1200px]:sticky min-[1200px]:top-[20px]"
            >
              <div className="flex flex-1 flex-col justify-between min-[810px]:h-[216px]">
                <div className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-[#F3F3F3]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                </div>

                <div className="mt-4 min-[810px]:mt-0">
                  <h3 className="max-w-[279px] font-mc-display text-[24px] leading-[28.8px] font-semibold text-[#061D13]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#3E3E3E]">
                    {card.text}
                  </p>
                </div>
              </div>

              <div className="relative h-[216px] w-full shrink-0 overflow-hidden rounded-[16px] min-[810px]:w-[302px]">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 809px) 100vw, 302px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </RevealBox>
      </div>
    </section>
  );
}
