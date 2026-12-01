"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function TestimonialsSection() {
  const { testimonials } = SITE_CONTENT;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function toggleVideo() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  }

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-white px-[20px] pt-[80px] pb-[60px] min-[810px]:px-[30px] min-[810px]:pt-[120px]"
    >
      <div className="container-1280">
        {/* Centered Header */}
        <RevealBox y={96} className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <SectionTag>{testimonials.tag}</SectionTag>
          <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {testimonials.heading}
          </h2>
        </RevealBox>

        {/* Featured Lime Card (1280x500 desktop) */}
        <RevealBox
          y={107}
          className="mt-12 flex flex-col justify-between gap-8 rounded-[20px] bg-[#DFFFA3] p-[20px] min-[810px]:p-[30px_20px] min-[1200px]:h-[500px] min-[1200px]:flex-row min-[1200px]:items-center"
        >
          {/* Left: Video 628x440 */}
          <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[16px] bg-[#061D13]/10 min-[810px]:h-[360px] min-[1200px]:h-[440px] min-[1200px]:w-[628px]">
            <video
              ref={videoRef}
              src={testimonials.featured.videoSrc}
              poster={testimonials.featured.posterSrc}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={testimonials.featured.videoLabel}
              onClick={toggleVideo}
              className="h-full w-full cursor-pointer object-cover"
            />
            {!playing ? (
              <button
                type="button"
                onClick={toggleVideo}
                aria-label={`Play video: ${testimonials.featured.videoLabel}`}
                className="absolute left-1/2 top-1/2 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#061D13] text-white shadow-lg transition-transform duration-200 hover:scale-[1.08]"
              >
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Right: Quote & Stat */}
          <div className="flex flex-1 flex-col justify-between min-[1200px]:h-[440px] min-[1200px]:px-4">
            <div>
              <Image
                src={testimonials.featured.logoSrc}
                alt="Maple House"
                width={130}
                height={30}
                className="h-[30px] w-auto object-contain"
              />

              <blockquote className="mt-6 font-mc-display text-[24px] leading-[1.25] font-semibold text-[#0B0B0B] min-[810px]:text-[32px] min-[810px]:leading-[38.4px]">
                {testimonials.featured.quote}
              </blockquote>

              <p className="mt-4 font-mc-body text-[16px]">
                <span className="font-medium text-[#0B0B0B]">
                  {testimonials.featured.name}
                </span>{" "}
                <span className="text-[#6F6F6F]">
                  {testimonials.featured.company}
                </span>
              </p>
            </div>

            <div className="mt-8 min-[1200px]:mt-0">
              <div className="font-mc-display text-[44px] leading-none font-semibold text-[#061D13] min-[810px]:text-[58px]">
                {testimonials.featured.statValue}
              </div>
              <p className="mt-1 font-mc-body text-[18px] text-[#6F6F6F] min-[810px]:text-[20px]">
                {testimonials.featured.statLabel}
              </p>
            </div>
          </div>
        </RevealBox>

        {/* Two Smaller Cards (628x249 each) */}
        <div className="mt-6 grid grid-cols-1 gap-6 min-[1200px]:grid-cols-2">
          {testimonials.smallCards.map((card, idx) => (
            <RevealBox
              key={card.name}
              x={idx === 0 ? -186 : 186}
              y={0}
              className="flex min-h-[249px] flex-col justify-between rounded-[16px] bg-[#F3F3F3] p-6"
            >
              <Image
                src={card.logoSrc}
                alt=""
                width={120}
                height={30}
                className="h-[30px] w-auto object-contain object-left"
              />

              <blockquote className="my-5 font-mc-display text-[22px] leading-[1.25] font-semibold text-[#061D13] min-[810px]:text-[24px] min-[810px]:leading-[28.8px]">
                {card.quote}
              </blockquote>

              <p className="font-mc-body text-[16px]">
                <span className="font-medium text-[#061D13]">{card.name}</span>{" "}
                <span className="text-[#6F6F6F]">{card.role}</span>
              </p>
            </RevealBox>
          ))}
        </div>
      </div>
    </section>
  );
}
