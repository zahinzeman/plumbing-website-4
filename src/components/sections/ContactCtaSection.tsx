"use client";

import { Check } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { RevealBox } from "@/components/ui/SectionPrimitives";

export function ContactCtaSection() {
  const { contactBand } = SITE_CONTENT;

  return (
    <section
      id="contact"
      className="flex min-h-[420px] w-full items-center bg-[#EDFDF6] px-[20px] py-[60px] min-[810px]:min-h-[510px] min-[810px]:px-[30px]"
    >
      <div className="container-1280 flex justify-center">
        <RevealBox
          y={50}
          className="flex max-w-[699px] flex-col items-center text-center"
        >
          <h2 className="font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {contactBand.heading}
          </h2>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-[10px] min-[810px]:w-auto min-[810px]:flex-row">
            <MasterCareButton
              label={contactBand.darkButtonLabel}
              href={contactBand.darkButtonHref}
              variant="dark"
              className="w-full min-[810px]:w-auto"
            />
            <MasterCareButton
              label={contactBand.yellowButtonLabel}
              href={contactBand.yellowButtonHref}
              variant="yellow"
              className="w-full min-[810px]:w-auto"
            />
          </div>

          <ul className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-2.5">
            {contactBand.checks.map((c) => (
              <li
                key={c}
                className="flex items-center gap-2 font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#0B0B0B]"
              >
                <Check className="h-4 w-4 text-[#0B0B0B]" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </RevealBox>
      </div>
    </section>
  );
}
