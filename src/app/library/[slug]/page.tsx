import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CornerDownRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LIBRARY_ARTICLES } from "@/data/library";

export function generateStaticParams() {
  return LIBRARY_ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function LibraryArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = LIBRARY_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <Link
          href="/library"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#52525B] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Open Library</span>
        </Link>

        <article className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#111111] border border-black/[0.07]">
              {article.category}
            </span>
            <span className="font-mono text-xs text-[#A1A1AA]">
              {article.readTime} · Updated {article.updatedAt}
            </span>
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.03em] text-[#111111]">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            {article.summary}
          </p>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          {/* 4-Part Open Library Breakdown */}
          <div className="mt-10 space-y-8">
            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                1. What It Is
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52525B]">
                {article.whatItIs}
              </p>
            </section>

            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                2. {article.formulaTitle}
              </h2>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-[#18181B] p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#F4F4F5]">
                <code>{article.formulaCode}</code>
              </pre>
            </section>

            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                3. Why We Chose It &amp; Honest Limitations
              </h2>
              <ul className="mt-4 space-y-3">
                {article.reasoningAndLimits.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#52525B]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D92D20]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                4. Primary References
              </h2>
              <ul className="mt-4 space-y-2.5">
                {article.references.map((ref) => (
                  <li
                    key={ref}
                    className="font-mono text-xs leading-relaxed text-[#52525B]"
                  >
                    • {ref}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#18181B] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-base font-medium">
                Ready to apply this without a fitness tracker?
              </p>
              <p className="mt-1 text-xs text-white/70">
                Create a free account to start your 60-second daily checklist.
              </p>
            </div>
            <Link
              href="/auth?mode=signup"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F4F4F5]"
            >
              <span>Start Check-in</span>
              <CornerDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
