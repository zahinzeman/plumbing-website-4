import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { CONTACT, SITE_CONTENT } from "@/content/site";
import { Navbar } from "@/components/global/Navbar";
import { FloatingCallWidget } from "@/components/global/FloatingCallWidget";
import { MasterCareButton } from "@/components/ui/MasterCareButton";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { Footer } from "@/components/sections/Footer";

const ALL_SERVICES = [
  ...SITE_CONTENT.services.cards,
  ...SITE_CONTENT.services.footerExtras.map((extra) => ({
    slug: extra.slug,
    title: extra.title,
    text: "Tailored interior upgrades, drywall finishing, fixture fitting, and clean home repairs.",
    image: "/images/9HhWP992jyykX1ZmKIoDOEJDB0.png",
    body: `<h2>Interior Home Maintenance &amp; Finishing</h2><p>${SITE_CONTENT.brandName} handles interior carpentry, trim, fixture updates, and post-repair restoration cleanly and on schedule.</p>`,
  })),
];

export async function generateStaticParams() {
  return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} | ${SITE_CONTENT.brandName}`,
    description: service.text,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <Navbar solidInitial />

      <main className="pt-[68px]">
        <section className="bg-[#061D13] px-[20px] py-16 text-white min-[810px]:px-[30px] min-[810px]:py-24">
          <div className="container-1280 grid grid-cols-1 items-center gap-10 min-[1024px]:grid-cols-2">
            <div>
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-[#DFFFA3] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All Services
              </Link>
              <h1 className="mt-5 font-mc-display text-[36px] leading-[1.1] font-semibold text-white min-[810px]:text-[52px]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-[540px] text-[18px] leading-[26px] text-[#C2C2C2]">
                {service.text}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MasterCareButton
                  label="Get Free Estimate"
                  href="#contact"
                  variant="lime"
                />
                <MasterCareButton
                  label={`Call ${CONTACT.phoneDisplay}`}
                  href={CONTACT.phoneHref}
                  variant="yellow"
                />
              </div>
            </div>

            <div className="relative h-[300px] w-full overflow-hidden rounded-[20px] min-[810px]:h-[380px]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-white px-[20px] py-16 min-[810px]:px-[30px]">
          <div className="container-1280 grid grid-cols-1 gap-12 min-[1024px]:grid-cols-[1fr_360px]">
            <article
              className="mc-prose"
              dangerouslySetInnerHTML={{ __html: service.body }}
            />

            <aside className="h-fit rounded-[20px] bg-[#F3F3F3] p-6">
              <h2 className="font-mc-display text-[22px] font-semibold text-[#061D13]">
                Why {SITE_CONTENT.brandName}?
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] font-medium text-[#061D13]">
                {SITE_CONTENT.benefits.checks.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#061D13]" />
                    <span>{c}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#061D13]" />
                  <span>1-year warranty on every repair</span>
                </li>
              </ul>
              <div className="mt-6">
                <MasterCareButton
                  label="Request a free Call"
                  href={CONTACT.phoneHref}
                  variant="yellow"
                  className="w-full"
                />
              </div>
            </aside>
          </div>
        </section>

        <ContactCtaSection />
      </main>

      <Footer />
      <FloatingCallWidget />
    </>
  );
}
