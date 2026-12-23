"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExploreMicroButton } from "@/components/ActionButtons";
import type { LibraryArticle } from "@/data/library";
import { EDITORIAL_EASE, fadeUp } from "@/lib/motion";

interface ResearchCardProps {
  article: LibraryArticle;
  className?: string;
}

export function ResearchCard({ article, className = "" }: ResearchCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
      className={`group editorial-card editorial-card-hover flex flex-col justify-between overflow-hidden rounded-2xl p-3 ${className}`}
    >
      <div>
        {/* Top image with floating translucent category pill */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F4F4F5]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 90vw, 380px"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            {article.category}
          </span>
        </div>

        {/* Title & Summary */}
        <div className="px-2 pt-5 pb-4">
          <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
            {article.title}
          </h3>
          <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-[#52525B]">
            {article.summary}
          </p>
        </div>
      </div>

      {/* Bottom Metadata + Outlined Explore ↗ */}
      <div className="flex items-end justify-between px-2 pb-2 pt-3 border-t border-black/[0.04]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
            Updated:
          </p>
          <p className="font-mono text-xs font-medium text-[#111111]">
            {article.updatedAt}
          </p>
        </div>
        <ExploreMicroButton href={`/library/${article.slug}`} />
      </div>
    </motion.article>
  );
}
