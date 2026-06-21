"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { NewsItem } from "@/data/news";
import { formatDate } from "@/lib/utils";

const categoryColors: Record<string, { bg: string; text: string }> = {
  Kegiatan: { bg: "#D8F3DC", text: "#1b4332" },
  Prestasi: { bg: "#FFD166", text: "#78350f" },
  Akademik: { bg: "#D4F0FF", text: "#0c4a6e" },
  Organisasi: { bg: "#FFD6E0", text: "#9d174d" },
};

interface NewsCardProps {
  news: NewsItem;
  index?: number;
  featured?: boolean;
}

export function NewsCard({ news, index = 0, featured = false }: NewsCardProps) {
  const colors = categoryColors[news.category] || { bg: "#D8F3DC", text: "#1b4332" };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <Link href={`/berita/${news.slug}`}>
        <article
          className="rounded-3xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl h-full flex flex-col"
          style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
        >
          {/* Image placeholder */}
          <div
            className="h-48 flex items-center justify-center relative overflow-hidden"
            style={{ background: `${colors.bg}` }}
          >
            <span className="text-5xl opacity-50">📰</span>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-3 left-3">
              <span
                className="text-xs font-medium px-3 py-1 rounded-full"
                style={{ background: "rgba(255,255,255,0.9)", color: colors.text }}
              >
                {news.category}
              </span>
            </div>
          </div>

          <div className="p-5 flex flex-col flex-1">
            <div className="flex items-center gap-3 mb-3 text-xs" style={{ color: "var(--text-muted)" }}>
              <span>{formatDate(news.publishedAt)}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {news.readTime} menit baca
              </span>
            </div>

            <h3 className="font-heading font-semibold text-base leading-snug mb-2 group-hover:opacity-80 transition-opacity"
              style={{ color: "var(--text)" }}>
              {news.title}
            </h3>

            <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: "var(--text-muted)" }}>
              {news.excerpt}
            </p>

            <div className="flex items-center justify-between">
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Oleh <span className="font-medium" style={{ color: "var(--dark-green)" }}>{news.author}</span>
              </p>
              <span
                className="text-xs flex items-center gap-1 font-medium group-hover:gap-2 transition-all"
                style={{ color: "var(--dark-green)" }}
              >
                Baca
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
