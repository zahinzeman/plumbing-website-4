import type { Metadata } from "next";
import { CONTACT, SITE_CONTENT } from "@/content/site";
import { Navbar } from "@/components/global/Navbar";
import { FloatingCallWidget } from "@/components/global/FloatingCallWidget";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE_CONTENT.brandName}`,
  description: `Terms and Conditions for ${SITE_CONTENT.brandName} services.`,
};

export default function TermsPage() {
  return (
    <>
      <Navbar solidInitial />
      <main className="bg-white pt-[68px]">
        <div className="mx-auto max-w-[846px] px-[20px] py-16 min-[810px]:px-[30px]">
          <h1 className="font-mc-display text-[40px] font-semibold text-[#061D13]">
            Terms &amp; Conditions
          </h1>
          <div className="mc-prose mt-6">
            <p>
              All repair estimates provided by {SITE_CONTENT.brandName} are confirmed in writing
              before work begins. Standard repairs include our 1-year workmanship warranty.
            </p>
            <h2>Service Scheduling</h2>
            <p>
              Arrival windows are confirmed by phone or email. For 24/7 emergency dispatch, call{" "}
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
