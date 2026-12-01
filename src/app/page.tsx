import { CONTACT, SITE_CONTENT } from "@/content/site";
import { Navbar } from "@/components/global/Navbar";
import { FloatingCallWidget } from "@/components/global/FloatingCallWidget";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoMarqueeSection } from "@/components/sections/LogoMarqueeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { PartnerSection } from "@/components/sections/PartnerSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: SITE_CONTENT.brandName,
    telephone: CONTACT.phoneDisplay,
    email: CONTACT.email,
    image: SITE_CONTENT.hero.vanImage,
    address: {
      "@type": "PostalAddress",
      streetAddress: "350 7 Avenue SW",
      addressLocality: "Calgary",
      addressRegion: "AB",
      postalCode: "T2P 3N9",
      addressCountry: "CA",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SITE_CONTENT.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <a
        href="#hero"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#061D13] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />

      <main>
        <HeroSection />
        <LogoMarqueeSection />
        <AboutSection />
        <WhyChooseUsSection />
        <WhoWeAreSection />
        <ServicesCarouselSection />
        <BenefitsSection />
        <TestimonialsSection />
        <TeamSection />
        <PartnerSection />
        <FaqSection />
        <BlogSection />
        <ContactCtaSection />
      </main>

      <Footer />
      <FloatingCallWidget />
    </>
  );
}
