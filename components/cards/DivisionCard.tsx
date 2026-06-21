"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface DivisionData {
  id: string;
  name: string;
  description: string;
  programs: string[];
  memberCount: number;
  color: string;
  emoji: string;
  head: string;
}

interface DivisionCardProps {
  division: DivisionData;
  index?: number;
}

export function DivisionCard({ division, index = 0 }: DivisionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="rounded-3xl p-6 transition-all duration-300 hover:shadow-xl cursor-default group"
      style={{ background: division.color, border: "2px solid transparent" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm"
          style={{ background: "rgba(255,255,255,0.6)" }}
        >
          {division.emoji}
        </div>
        <span
          className="text-xs font-medium px-3 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.5)", color: "var(--dark-green)" }}
        >
          {division.memberCount} anggota
        </span>
      </div>

      <h3 className="font-heading font-bold text-lg mb-2" style={{ color: "var(--dark-green)" }}>
        {division.name}
      </h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
        {division.description}
      </p>

      <div className="mb-4">
        <p className="text-xs font-medium mb-2" style={{ color: "var(--dark-green)" }}>
          Program Unggulan:
        </p>
        <ul className="space-y-1">
          {division.programs.slice(0, 3).map((prog) => (
            <li key={prog} className="text-xs flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--dark-green)" }} />
              {prog}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-black/5">
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Kepala Divisi</p>
          <p className="text-sm font-medium" style={{ color: "var(--dark-green)" }}>{division.head}</p>
        </div>
        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: "var(--dark-green)" }} />
      </div>
    </motion.div>
  );
}
