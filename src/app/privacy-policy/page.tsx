import type { Metadata } from "next";
import { CONTACT, SITE_CONTENT } from "@/content/site";
import { Navbar } from "@/components/global/Navbar";
import { FloatingCallWidget } from "@/components/global/FloatingCallWidget";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_CONTENT.brandName}`,
  description: `Privacy Policy for ${SITE_CONTENT.brandName} home repair and plumbing services.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar solidInitial />
      <main className="bg-white pt-[68px]">
        <div className="mx-auto max-w-[846px] px-[20px] py-16 min-[810px]:px-[30px]">
          <h1 className="font-mc-display text-[40px] font-semibold text-[#061D13]">
            Privacy Policy
          </h1>
          <div className="mc-prose mt-6">
            <p>
              {SITE_CONTENT.brandName} respects your privacy and protects any contact details
              shared when booking a technician or subscribing to our newsletter.
            </p>
            <h2>Information We Collect</h2>
            <p>
              We collect your name, phone number, email address, and service address solely to
              coordinate estimates, dispatch licensed technicians, and send requested updates.
            </p>
            <h2>Contact</h2>
            <p>
              Questions? Reach us at <a href={CONTACT.emailHref}>{CONTACT.email}</a> or call{" "}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingCallWidget />
    </>
  );
}
