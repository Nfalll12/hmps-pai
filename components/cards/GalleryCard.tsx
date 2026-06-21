"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { GalleryItem } from "@/data/gallery";
import { formatDate } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  MUSWA: "#D8F3DC",
  Seminar: "#D4F0FF",
  Kajian: "#FFD6E0",
  PHBI: "#FFD166",
  "Bakti Sosial": "#E8D5FF",
};

const categoryEmoji: Record<string, string> = {
  MUSWA: "🏛️",
  Seminar: "🎓",
  Kajian: "📖",
  PHBI: "🌙",
  "Bakti Sosial": "❤️",
};

interface GalleryCardProps {
  item: GalleryItem;
  index?: number;
  variant?: "polaroid" | "card";
  rotation?: number;
}

export function GalleryCard({ item, index = 0, variant = "card", rotation = 0 }: GalleryCardProps) {
  const bg = categoryColors[item.category] || "#D8F3DC";
  const emoji = categoryEmoji[item.category] || "📸";

  if (variant === "polaroid") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: rotation }}
        whileInView={{ opacity: 1, scale: 1, rotate: rotation }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
        className="polaroid cursor-pointer relative"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Image area */}
        <div
          className="w-full h-40 rounded flex items-center justify-center relative overflow-hidden mb-3"
          style={{ background: bg }}
        >
          <span className="text-5xl">{emoji}</span>
          <div className="absolute top-2 right-2 text-xs font-medium px-2 py-0.5 rounded-full bg-white/80"
            style={{ color: "var(--dark-green)" }}>
            {item.category}
          </div>
        </div>

        {/* Polaroid caption */}
        <div className="px-1">
          <p className="font-heading text-sm font-semibold text-center"
            style={{ color: "#1a1a1a", fontFamily: "'Fredoka', sans-serif" }}>
            {item.title}
          </p>
          <p className="text-xs text-center text-gray-400 mt-1">
            {formatDate(item.date)}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-xl"
      style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{ background: bg, height: item.height > item.width ? "280px" : "200px" }}
      >
        <span className="text-6xl">{emoji}</span>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: "rgba(255,255,255,0.9)", color: "var(--dark-green)" }}
          >
            {item.category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-heading font-semibold text-sm mb-1" style={{ color: "var(--text)" }}>
          {item.title}
        </h3>
        <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{item.description}</p>
        <div className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
          <Calendar className="w-3 h-3" />
          {formatDate(item.date)}
        </div>
      </div>
    </motion.div>
  );
}
