"use client";

import Image from "next/image";
import Link from "next/link";
import { SITE_CONTENT } from "@/content/site";
import { TextRollLink } from "@/components/ui/MasterCareButton";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function BlogSection() {
  const { blog } = SITE_CONTENT;
  const [card1, card2] = blog.posts;

  return (
    <section
      id="blog"
      className="w-full bg-[#061D13] px-[20px] py-[80px] min-[810px]:px-[30px] min-[810px]:py-[120px]"
    >
      <div className="container-1280">
        {/* Header Row */}
        <RevealBox
          y={50}
          className="flex flex-col justify-between gap-6 min-[810px]:flex-row min-[810px]:items-end"
        >
          <div>
            <SectionTag dark>{blog.tag}</SectionTag>
            <h2 className="mt-4 font-mc-display text-[36px] leading-[1.1] font-semibold text-white min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
              {blog.heading}
            </h2>
          </div>

          <TextRollLink
            label={blog.allLinkLabel}
            href={blog.allLinkHref}
            darkSection
            showArrow
            className="text-[18px] text-white"
          />
        </RevealBox>

        {/* Two Cards Side-by-Side (630px each) */}
        <RevealBox
          y={40}
          className="mt-12 grid grid-cols-1 gap-6 min-[1200px]:grid-cols-2"
        >
          {/* Card 1: Image 630x486 with gradient overlay and text inside bottom-left */}
          {card1 ? (
            <Link
              href={`/blogs/${card1.slug}`}
              className="group relative block h-[400px] w-full overflow-hidden rounded-[16px] min-[810px]:h-[486px]"
            >
              <Image
                src={card1.image}
                alt={card1.imageAlt}
                fill
                sizes="(max-width: 1199px) 100vw, 630px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,28,18,0) -18%, rgba(6,29,19,0.8) 84%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-[24px] min-[810px]:p-[30px]">
                <div className="flex items-center gap-2.5 font-mc-body text-[16px] font-medium text-[#C2C2C2]">
                  <span>{card1.date}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFFFA3]" />
                  <span>{card1.time}</span>
                </div>
                <h3 className="mt-2.5 max-w-[434px] font-mc-display text-[26px] leading-[1.2] font-semibold text-white group-hover:underline group-hover:underline-offset-4 min-[810px]:text-[32px] min-[810px]:leading-[38.4px]">
                  {card1.title}
                </h3>
              </div>
            </Link>
          ) : null}

          {/* Card 2: Image 630x339 with date & title BELOW image */}
          {card2 ? (
            <Link href={`/blogs/${card2.slug}`} className="group block w-full">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] min-[810px]:h-[339px]">
                <Image
                  src={card2.image}
                  alt={card2.imageAlt}
                  fill
                  sizes="(max-width: 1199px) 100vw, 630px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-5">
                <div className="flex items-center gap-2.5 font-mc-body text-[16px] font-medium text-[#C2C2C2]">
                  <span>{card2.date}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFFFA3]" />
                  <span>{card2.time}</span>
                </div>
                <h3 className="mt-2.5 font-mc-display text-[26px] leading-[1.2] font-semibold text-white group-hover:underline group-hover:underline-offset-4 min-[810px]:text-[32px] min-[810px]:leading-[38.4px]">
                  {card2.title}
                </h3>
              </div>
            </Link>
          ) : null}
        </RevealBox>
      </div>
    </section>
  );
}
