"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AtSign, X, Link2, Mail, ArrowRight } from "lucide-react";
import { Member } from "@/data/members";

interface MemberCardProps {
  member: Member;
  index?: number;
}

export function MemberCard({ member, index = 0 }: MemberCardProps) {
  const divisionColors: Record<string, string> = {
    "Pengurus Inti": "#D8F3DC",
    "Akademik & Keilmuan": "#B7E4C7",
    "Sosial & Pengabdian": "#FFE8A1",
    "Media & Informasi": "#D4F0FF",
    "Minat & Bakat": "#FFD6E0",
  };

  const bgColor = divisionColors[member.division] || "#D8F3DC";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5 }}
    >
      <Link href={`/anggota/${member.slug}`}>
        <div
          className="rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
          style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
        >
          {/* Avatar area */}
          <div
            className="h-36 flex items-center justify-center relative overflow-hidden"
            style={{ background: bgColor }}
          >
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl font-heading font-bold shadow-lg"
              style={{ background: "white", color: "var(--dark-green)" }}>
              {member.nickname.charAt(0)}
            </div>
            <div className="absolute top-3 right-4 text-2xl opacity-20 group-hover:opacity-40 transition-opacity">✨</div>
          </div>

          {/* Info */}
          <div className="p-5">
            <div className="mb-3">
              <p className="font-heading font-semibold text-base leading-tight mb-0.5"
                style={{ color: "var(--text)" }}>
                {member.name}
              </p>
              <p className="text-xs font-medium" style={{ color: "var(--dark-green)" }}>
                {member.position}
              </p>
            </div>

            <span
              className="inline-block text-xs px-3 py-1 rounded-full font-medium mb-4"
              style={{ background: bgColor, color: "var(--dark-green)" }}
            >
              {member.division}
            </span>

            {/* Social links */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {member.instagram && (
                  <a
                    href={`https://instagram.com/${member.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
                    style={{ background: "var(--primary)" }}
                    aria-label="Instagram"
                  >
                    <AtSign className="w-3.5 h-3.5" style={{ color: "var(--dark-green)" }} />
                  </a>
                )}
                {member.twitter && (
                  <a
                    href={`https://twitter.com/${member.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
                    style={{ background: "var(--primary)" }}
                    aria-label="Twitter/X"
                  >
                    <X className="w-3.5 h-3.5" style={{ color: "var(--dark-green)" }} />
                  </a>
                )}
                {member.linkedin && (
                  <a
                    href={`https://linkedin.com/in/${member.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
                    style={{ background: "var(--primary)" }}
                    aria-label="LinkedIn"
                  >
                    <Link2 className="w-3.5 h-3.5" style={{ color: "var(--dark-green)" }} />
                  </a>
                )}
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
                    style={{ background: "var(--primary)" }}
                    aria-label="Email"
                  >
                    <Mail className="w-3.5 h-3.5" style={{ color: "var(--dark-green)" }} />
                  </a>
                )}
              </div>
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "var(--dark-green)" }} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
