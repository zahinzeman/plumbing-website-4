"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";

const NOISE_SVG_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { hero } = SITE_CONTENT;

  return (
    <section
      id="hero"
      className="relative h-[820px] w-full overflow-hidden min-[810px]:h-[1218px]"
    >
      {/* Layer 1: Sky background */}
      <Image
        src={hero.skyImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-[50%_0%]"
      />

      {/* Layer 2: Film grain Noise Overlay at opacity 0.05 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.05]"
        style={{ backgroundImage: `url("${NOISE_SVG_URI}")`, backgroundRepeat: "repeat" }}
      />

      {/* Layer 3: Van photo with transparent sky (top 562px, height 656px at 1440px) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[400px] min-[810px]:top-[562px] min-[810px]:h-[656px]">
        <div className="relative mx-auto h-full w-[120%] -translate-x-[8.33%] min-[810px]:w-full min-[810px]:translate-x-0">
          <Image
            src={hero.vanImage}
            alt={hero.vanAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_0%]"
          />
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[860px] flex-col items-center px-[20px] pt-[120px] min-[810px]:max-w-[640px] min-[810px]:px-[30px] min-[810px]:pt-[160px] min-[1200px]:max-w-[860px]">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.001, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.44, 0, 0.56, 1] }}
          className="flex w-full flex-col items-center text-center"
        >
          {/* 24/7 Pill Badge */}
          <div className="inline-flex h-[36px] items-center gap-[10px] rounded-[99px] bg-[#172A46] p-[4px_14px_4px_4px]">
            <span className="inline-flex items-center justify-center rounded-[99px] bg-[#2078E8] px-[10px] py-[3px] font-pf-ui text-[14px] leading-none font-medium text-white">
              {hero.badgeChip}
            </span>
            <span className="font-pf-ui text-[14px] leading-[22.4px] font-medium tracking-[-0.28px] text-white">
              {hero.badgeText}
            </span>
          </div>

          {/* Hero H1 */}
          <h1 className="mt-[20px] max-w-[800px] font-pf-heading text-[36px] leading-[1.15] font-medium tracking-[-0.72px] text-[#111111] min-[810px]:text-[48px] min-[810px]:leading-[1.1] min-[810px]:tracking-[-0.96px] min-[1200px]:text-[64px] min-[1200px]:leading-[70.4px] min-[1200px]:tracking-[-1.28px]">
            {hero.heading}
          </h1>

          {/* Hero Paragraph */}
          <p className="mt-[20px] max-w-[560px] font-pf-body text-[16px] leading-[1.45] font-medium tracking-[-0.18px] text-[#111111]/70 min-[810px]:text-[18px] min-[810px]:leading-[25.2px]">
            {hero.paragraph}
          </p>

          {/* Hero CTA Buttons */}
          <div className="mt-[32px] flex w-full flex-col items-center justify-center gap-3 min-[810px]:w-auto min-[810px]:flex-row">
            {/* Primary: Book a plumber */}
            <a
              href={hero.primaryCta.href}
              className="group inline-flex h-[42px] w-full items-center justify-between gap-3 rounded-[12px] bg-[#2078E8] p-[6px_6px_6px_14px] font-pf-ui text-[16px] font-medium text-white transition-colors duration-200 hover:bg-[#172A46] min-[810px]:w-auto"
            >
              <span>{hero.primaryCta.label}</span>
              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-white text-[#2078E8] transition-colors duration-200 group-hover:text-[#172A46]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            {/* Secondary: Call (555) 000-0000 */}
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex h-[42px] w-full items-center justify-between gap-3 rounded-[12px] bg-[#172A46] p-[6px_6px_6px_14px] font-pf-ui text-[16px] font-medium text-white transition-colors duration-200 hover:bg-[#2078E8] min-[810px]:w-auto"
            >
              <span>{hero.secondaryCta.label}</span>
              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#2078E8] text-white transition-colors duration-200 group-hover:bg-white group-hover:text-[#2078E8]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
