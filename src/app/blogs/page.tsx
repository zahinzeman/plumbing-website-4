import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONTENT } from "@/content/site";
import { Navbar } from "@/components/global/Navbar";
import { FloatingCallWidget } from "@/components/global/FloatingCallWidget";
import { SectionTag } from "@/components/ui/SectionPrimitives";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: `Blog & Resources | ${SITE_CONTENT.brandName}`,
  description: SITE_CONTENT.seo.description,
};

export default function BlogsIndexPage() {
  return (
    <>
      <Navbar solidInitial />

      <main className="pt-[68px]">
        <section className="bg-[#061D13] px-[20px] py-20 text-white min-[810px]:px-[30px]">
          <div className="container-1280">
            <SectionTag dark>{SITE_CONTENT.blog.tag}</SectionTag>
            <h1 className="mt-4 font-mc-display text-[36px] leading-[1.1] font-semibold text-white min-[810px]:text-[58px]">
              {SITE_CONTENT.blog.heading}
            </h1>

            <div className="mt-12 grid grid-cols-1 gap-8 min-[1024px]:grid-cols-2">
              {SITE_CONTENT.blog.posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="group block overflow-hidden rounded-[16px] bg-[#1A3127] transition-transform hover:-translate-y-1"
                >
                  <div className="relative h-[280px] w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 620px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2.5 text-[15px] font-medium text-[#C2C2C2]">
                      <span>{post.date}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DFFFA3]" />
                      <span>{post.time}</span>
                    </div>
                    <h2 className="mt-2 font-mc-display text-[26px] leading-[1.25] font-semibold text-white group-hover:underline">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-[15px] leading-[22px] text-[#C2C2C2]">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactCtaSection />
      </main>

      <Footer />
      <FloatingCallWidget />
    </>
  );
}
