"use client";

import Image from "next/image";
import { SITE_CONTENT } from "@/content/site";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function TeamSection() {
  const { team } = SITE_CONTENT;
  const startOffsets = [86, 108, 96, 96];

  return (
    <section className="w-full bg-white px-[20px] py-[40px] min-[810px]:px-[30px] min-[810px]:py-[60px]">
      <div className="container-1280">
        <RevealBox y={96} className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <SectionTag>{team.tag}</SectionTag>
          <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {team.heading}
          </h2>
        </RevealBox>

        <div className="mt-12 grid grid-cols-1 gap-6 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-4">
          {team.members.map((member, idx) => (
            <RevealBox
              key={member.name}
              y={startOffsets[idx] ?? 96}
              delay={idx * 0.08}
              className="group flex flex-col"
            >
              <div className="relative h-[336px] w-full overflow-hidden rounded-[16px] bg-slate-100">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 302px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] text-[#061D13]">
                    {member.name}
                  </h3>
                  <p className="font-mc-body text-[14px] leading-[18px] font-medium text-[#6F6F6F]">
                    {member.role}
                  </p>
                </div>

                <a
                  href={member.xHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on X`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#061D13] text-white transition-colors duration-200 hover:bg-[#1A3127]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </RevealBox>
          ))}
        </div>
      </div>
    </section>
  );
}
