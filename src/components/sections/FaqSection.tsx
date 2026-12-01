"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONTENT } from "@/content/site";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { RevealBox } from "@/components/ui/SectionPrimitives";

export function FaqSection() {
  const { faq } = SITE_CONTENT;
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-white px-[20px] pt-[40px] pb-[80px] min-[810px]:px-[30px] min-[810px]:pt-[60px] min-[810px]:pb-[120px]"
    >
      <div className="container-1280">
        <RevealBox y={96} className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <h2 className="font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {faq.heading}
          </h2>
          <p className="mt-4 font-mc-body text-[18px] leading-[24px] font-normal text-[#3E3E3E] min-[810px]:text-[20px] min-[810px]:leading-[26px]">
            {faq.lead}
          </p>
          <div className="mt-6">
            <MasterCareButton
              label={faq.ctaLabel}
              href={faq.ctaHref}
              variant="lime"
            />
          </div>
        </RevealBox>

        {/* Single column 846px wide, exclusive one-open-at-a-time */}
        <RevealBox y={60} className="mx-auto mt-12 flex w-full max-w-[846px] flex-col gap-4">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `mc-faq-panel-${idx}`;
            return (
              <div
                key={item.q}
                className="rounded-[20px] bg-[#F3F3F3] p-5 min-[810px]:p-6"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#061D13]"
                  >
                    <span className="max-w-[730px] font-mc-body text-[18px] leading-[23.4px] font-medium text-[#061D13]">
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#061D13] text-white"
                    >
                      {/* Horizontal bar */}
                      <span className="block h-[2px] w-3 rounded-full bg-white" />
                      {/* Vertical bar (rotates & fades out when open) */}
                      <motion.span
                        animate={{
                          rotate: isOpen ? 90 : 0,
                          opacity: isOpen ? 0 : 1,
                        }}
                        transition={{ duration: prefersReduced ? 0 : 0.25 }}
                        className="absolute block h-3 w-[2px] rounded-full bg-white"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: prefersReduced ? 0 : 0.35,
                        ease: [0.44, 0, 0.56, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 font-mc-body text-[16px] leading-[23.4px] font-normal text-[#505050] min-[810px]:text-[18px]">
                        {item.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </RevealBox>
      </div>
    </section>
  );
}
