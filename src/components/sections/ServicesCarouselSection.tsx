"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONTENT } from "@/content/site";
import { TextRollLink } from "@/components/ui/MasterCareButton";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function ServicesCarouselSection() {
  const { services } = SITE_CONTENT;
  const prefersReduced = useReducedMotion();
  const total = services.cards.length;
  // Duplicate array 3x so looping slide stays seamless in both directions
  const [index, setIndex] = useState<number>(total);

  function prev() {
    setIndex((i) => (i <= 0 ? total * 2 - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i >= total * 2 ? total : i + 1));
  }

  const loopCards = [...services.cards, ...services.cards, ...services.cards];

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-white px-[20px] pt-[40px] pb-[60px] min-[810px]:px-[30px] min-[810px]:pt-[60px]"
    >
      {/* Full-width #061D13 band behind lower half of cards (height 342px at bottom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[342px] bg-[#061D13]"
      />

      <div className="container-1280 relative z-10">
        {/* Centered Header */}
        <RevealBox y={76} className="mx-auto flex max-w-[676px] flex-col items-center text-center">
          <SectionTag>{services.tag}</SectionTag>

          <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {services.heading}
          </h2>

          <p className="mt-4 font-mc-body text-[18px] leading-[24px] font-normal text-[#3E3E3E] min-[810px]:text-[20px] min-[810px]:leading-[26px]">
            {services.lead}
          </p>
        </RevealBox>

        {/* Carousel Track + Seam Arrow Buttons */}
        <RevealBox y={113} className="relative mt-14">
          {/* Left Arrow Button on white/dark seam */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous service"
            className="absolute -left-2 top-[280px] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#DFFFA3] shadow-md transition-transform hover:scale-105 min-[1200px]:-left-5"
          >
            <Image
              src={services.backArrow}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] object-contain"
            />
          </button>

          {/* Right Arrow Button on white/dark seam */}
          <button
            type="button"
            onClick={next}
            aria-label="Next service"
            className="absolute -right-2 top-[280px] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#DFFFA3] shadow-md transition-transform hover:scale-105 min-[1200px]:-right-5"
          >
            <Image
              src={services.nextArrow}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] object-contain"
            />
          </button>

          <div className="overflow-hidden">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) next();
                else if (info.offset.x > 50) prev();
              }}
              animate={{ x: `calc(-${index} * (var(--card-step, 435px)))` }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 28, duration: 0.5 }
              }
              className="flex gap-6 [--card-step:calc(100%+24px)] min-[810px]:[--card-step:calc(50%+12px)] min-[1200px]:[--card-step:435px]"
            >
              {loopCards.map((card, i) => (
                <article
                  key={`${card.slug}-${i}`}
                  className="group flex h-[560px] w-full shrink-0 flex-col overflow-hidden rounded-[16px] bg-white shadow-sm min-[810px]:w-[calc(50%-12px)] min-[1200px]:w-[411px]"
                >
                  <Link
                    href={`/services/${card.slug}`}
                    className="relative h-[280px] w-full shrink-0 overflow-hidden rounded-t-[16px]"
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 809px) 100vw, 411px"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span
                        aria-hidden="true"
                        className="block h-[2px] w-4 bg-[#061D13]"
                      />
                      <h3 className="mt-3 font-mc-display text-[28px] leading-[1.2] font-semibold text-[#061D13] min-[810px]:text-[32px] min-[810px]:leading-[38.4px]">
                        <Link href={`/services/${card.slug}`}>{card.title}</Link>
                      </h3>
                      <p className="mt-2 font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#3E3E3E]">
                        {card.text}
                      </p>
                    </div>

                    <div className="pt-4">
                      <TextRollLink
                        label="Get Service"
                        href={`/services/${card.slug}`}
                        showArrow
                        className="text-[16px] text-[#061D13]"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
        </RevealBox>
      </div>
    </section>
  );
}
