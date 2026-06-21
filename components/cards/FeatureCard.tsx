"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Program } from "@/data/programs";

interface FeatureCardProps {
  program: Program;
  index?: number;
}

const iconMap: Record<string, string> = {
  BookOpen: "📚",
  Heart: "❤️",
  Users: "👥",
  Star: "⭐",
  Trophy: "🏆",
};

export function FeatureCard({ program, index = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Link href={`/proker#${program.slug}`}>
        <div
          className="rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:shadow-xl h-full"
          style={{ background: program.color, border: "2px solid transparent" }}
        >
          <div className="text-4xl mb-4">{iconMap[program.icon] || "✨"}</div>

          <div className="mb-2">
            <span
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.5)", color: "var(--dark-green)" }}
            >
              {program.division}
            </span>
          </div>

          <h3 className="font-heading font-bold text-xl mb-2 mt-3" style={{ color: "var(--dark-green)" }}>
            {program.title}
          </h3>

          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
            {program.description}
          </p>

          <div className="flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all"
            style={{ color: "var(--dark-green)" }}>
            Lihat Detail
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
