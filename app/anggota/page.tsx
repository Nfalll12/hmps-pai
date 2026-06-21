"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Users } from "lucide-react";
import { members, divisions } from "@/data/members";
import { MemberCard } from "@/components/cards/MemberCard";

export default function AnggotaPage() {
  const [search, setSearch] = useState("");
  const [activeDiv, setActiveDiv] = useState("Semua");

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchSearch = 
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.nickname.toLowerCase().includes(search.toLowerCase()) ||
        m.position.toLowerCase().includes(search.toLowerCase()) ||
        m.division.toLowerCase().includes(search.toLowerCase());
      const matchDiv = activeDiv === "Semua" || m.division === activeDiv;
      return matchSearch && matchDiv;
    });
  }, [search, activeDiv]);

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">👥</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Anggota HMPS PAI
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Kenali keluarga besar HMPS PAI INISNU Temanggung
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="text-2xl font-heading font-bold" style={{ color: "var(--dark-green)" }}>
              {members.length}
            </span>
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>anggota aktif</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                placeholder="Cari nama, posisi, atau divisi..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm outline-none transition-all"
                style={{
                  background: "var(--card-bg)",
                  border: "2px solid var(--border)",
                  color: "var(--text)",
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--secondary)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
            </div>
          </div>

          {/* Division filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {divisions.map((div) => (
              <button
                key={div}
                onClick={() => setActiveDiv(div)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={
                  activeDiv === div
                    ? { background: "var(--dark-green)", color: "white" }
                    : { background: "var(--primary)", color: "var(--dark-green)" }
                }
              >
                {div}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="mb-6">
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Menampilkan <span className="font-semibold" style={{ color: "var(--dark-green)" }}>{filtered.length}</span> anggota
            </p>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filtered.map((member, i) => (
                <MemberCard key={member.id} member={member} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-heading font-semibold text-lg mb-2" style={{ color: "var(--text)" }}>
                Anggota tidak ditemukan
              </p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Coba ubah kata kunci atau filter divisi
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
