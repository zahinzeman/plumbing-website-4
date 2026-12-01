import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SITE_CONTENT } from "@/content/site";
import { Navbar } from "@/components/global/Navbar";
import { FloatingCallWidget } from "@/components/global/FloatingCallWidget";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { Footer } from "@/components/sections/Footer";

export async function generateStaticParams() {
  return SITE_CONTENT.blog.posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = SITE_CONTENT.blog.posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | ${SITE_CONTENT.brandName}`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = SITE_CONTENT.blog.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Navbar solidInitial />

      <main className="bg-white pt-[68px]">
        <article className="mx-auto max-w-[846px] px-[20px] py-16 min-[810px]:px-[30px]">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#061D13] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All Blogs
          </Link>

          <div className="mt-6 flex items-center gap-2.5 text-[15px] font-medium text-[#6F6F6F]">
            <span>{post.date}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#061D13]" />
            <span>{post.time}</span>
          </div>

          <h1 className="mt-3 font-mc-display text-[36px] leading-[1.12] font-semibold text-[#061D13] min-[810px]:text-[48px]">
            {post.title}
          </h1>

          <p className="mt-4 text-[18px] leading-[26px] text-[#3E3E3E]">
            {post.excerpt}
          </p>

          <div className="relative mt-8 h-[280px] w-full overflow-hidden rounded-[20px] min-[810px]:h-[420px]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 846px) 100vw, 846px"
              className="object-cover"
            />
          </div>

          <div
            className="mc-prose mt-10"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />
        </article>

        <ContactCtaSection />
      </main>

      <Footer />
      <FloatingCallWidget />
    </>
  );
}
