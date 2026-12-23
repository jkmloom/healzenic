"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ResearchCard } from "@/components/ResearchCard";
import {
  LIBRARY_ARTICLES,
  LIBRARY_CATEGORIES,
  type LibraryCategory,
} from "@/data/library";
import { EDITORIAL_EASE, fadeUp, staggerContainer } from "@/lib/motion";

type FilterOption = "All" | LibraryCategory;

export default function OpenLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");

  const categories: FilterOption[] = ["All", ...LIBRARY_CATEGORIES];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIBRARY_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#52525B] border border-black/[0.07]">
              Public Knowledge Base · No Login Required
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#111111]">
              Open{" "}
              <span className="font-serif italic font-normal">Library</span>
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#52525B]">
              Every formula, dietary rule, sleep benchmark, and exercise
              decision tree used inside Healzenic—published openly with its
              scientific rationale and honest limitations.
            </p>
          </motion.div>

          {/* Search Input */}
          <motion.div variants={fadeUp} className="w-full md:w-72">
            <label htmlFor="library-search" className="sr-only">
              Search Open Library
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
              <input
                id="library-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search formulas, vegan, yoga..."
                className="w-full rounded-xl border border-black/[0.08] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-black/25 focus:outline-none"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Category Filter Tabs with layoutId sliding pill */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-black/[0.07] pb-5">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#52525B] hover:text-[#111111] bg-white/70 border border-black/[0.06]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="library-filter-pill"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-[#18181B]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <motion.div
            key={`${selectedCategory}-${query}`}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredArticles.map((article) => (
              <ResearchCard key={article.slug} article={article} />
            ))}
          </motion.div>
        ) : (
          <div className="mt-12 rounded-2xl border border-black/[0.07] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#111111]">
              No research entries matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="mt-3 text-xs font-medium text-[#D92D20] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Methodology & Limitations Disclosure */}
        <section
          id="methodology"
          className="mt-16 editorial-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F4F5] text-[#111111]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                Methodology &amp; Limitations Disclosure
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Healzenic is designed for people without clinical wearables or
                expensive smartwatches. Self-reported checklists and standard
                equations (BMI, WHtR, Mifflin-St Jeor) provide reliable
                directional trends—not lab-grade diagnostics. All formulas are
                open-sourced so researchers, nutritionists, and contributors can
                audit and refine them on GitHub.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
