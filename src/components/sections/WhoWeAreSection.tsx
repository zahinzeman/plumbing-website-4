"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { RevealBox, SectionTag } from "@/components/ui/SectionPrimitives";

export function WhoWeAreSection() {
  const { whoWeAre } = SITE_CONTENT;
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
    <section className="w-full overflow-hidden bg-white px-[20px] py-[40px] min-[810px]:px-[30px] min-[810px]:py-[60px]">
      <div className="container-1280 flex flex-col items-center justify-between gap-10 min-[1200px]:flex-row min-[1200px]:gap-[70px]">
        {/* Left: Video card 605x355 */}
        <RevealBox
          x={-113}
          y={0}
          className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-slate-100 min-[810px]:h-[355px] min-[1200px]:w-[605px] shrink-0"
        >
          <video
            ref={videoRef}
            src={whoWeAre.videoSrc}
            poster={whoWeAre.posterSrc}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={whoWeAre.videoLabel}
            onClick={toggleVideo}
            className="h-full w-full cursor-pointer object-cover"
          />

          {!playing ? (
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={`Play video: ${whoWeAre.videoLabel}`}
              className="absolute left-1/2 top-1/2 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#061D13] text-white shadow-lg transition-transform duration-200 hover:scale-[1.08]"
            >
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </button>
          ) : null}
        </RevealBox>

        {/* Right: Content 605px */}
        <RevealBox x={118} y={0} className="w-full min-[1200px]:w-[605px]">
          <SectionTag>{whoWeAre.tag}</SectionTag>

          <h2 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-[#061D13] min-[810px]:text-[44px] min-[1200px]:text-[58px] min-[1200px]:leading-[63.8px]">
            {whoWeAre.heading}
          </h2>

          <p className="mt-5 font-mc-body text-[18px] leading-[24px] font-normal text-[#061D13] min-[810px]:text-[20px] min-[810px]:leading-[26px]">
            {whoWeAre.paragraph}
          </p>

          <div className="mt-8">
            <MasterCareButton
              label={whoWeAre.ctaLabel}
              href={whoWeAre.ctaHref}
              variant="lime"
            />
          </div>
        </RevealBox>
      </div>
    </section>
  );
}
