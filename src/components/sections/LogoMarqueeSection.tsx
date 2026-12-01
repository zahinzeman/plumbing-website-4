import Image from "next/image";
import { SITE_CONTENT } from "@/content/site";

export function LogoMarqueeSection() {
  const { logos } = SITE_CONTENT;
  const track = [...logos.items, ...logos.items];

  return (
    <section className="w-full bg-white px-[20px] py-[40px] min-[810px]:h-[206px] min-[810px]:px-[30px] min-[810px]:py-[60px]">
      <div className="container-1280 flex flex-col items-center">
        <p className="text-center font-mc-body text-[20px] leading-[26px] font-medium text-[#061D13]">
          {logos.heading}
        </p>

        <div className="logo-marquee-wrap logo-marquee-mask mt-[30px] w-full overflow-hidden">
          <div className="logo-marquee-track flex w-max items-center gap-[72px]">
            {track.map((logo, idx) => (
              <div key={`${logo.src}-${idx}`} className="shrink-0">
                <Image
                  src={logo.src}
                  alt={idx < logos.items.length ? logo.alt : ""}
                  width={130}
                  height={30}
                  className="h-[30px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
