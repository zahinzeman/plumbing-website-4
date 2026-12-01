"use client";

import Image from "next/image";
import { SITE_CONTENT } from "@/content/site";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function AboutSection() {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      className="w-full bg-white px-[20px] py-[40px] min-[810px]:px-[30px] min-[810px]:py-[60px]"
    >
      <div className="container-1280 flex flex-col items-center">
        <SectionTag>{about.tag}</SectionTag>

        <RevealBox y={52} rotateX={34} className="mt-5 w-full max-w-[925px]">
          <h3 className="text-center font-mc-display text-[24px] leading-[1.25] font-semibold text-[#061D13] min-[810px]:text-[32px] min-[810px]:leading-[38.4px]">
            {about.statement}
          </h3>
        </RevealBox>

        {/* Staggered 4-image row (2x2 on mobile, 4-col bottom-aligned on desktop) */}
        <div className="mt-12 grid w-full grid-cols-2 items-end gap-4 min-[810px]:grid-cols-4 min-[810px]:gap-6">
          {about.images.map((img, idx) => {
            const fromY = img.tall ? -67 : 67;
            return (
              <RevealBox
                key={img.src}
                y={fromY}
                delay={idx * 0.08}
                className={`relative w-full overflow-hidden rounded-[16px] ${
                  img.tall
                    ? "h-[200px] min-[810px]:h-[316px]"
                    : "h-[160px] min-[810px]:h-[250px]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 809px) 50vw, 263px"
                  className="object-cover"
                />
              </RevealBox>
            );
          })}
        </div>
      </div>
    </section>
  );
}
