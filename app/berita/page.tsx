"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { newsItems, newsCategories } from "@/data/news";
import { NewsCard } from "@/components/cards/NewsCard";
import { Search } from "lucide-react";

export default function BeritaPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered = newsItems.filter((n) => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "Semua" || n.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">📰</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Berita & Kegiatan
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Ikuti terus kabar terbaru dari HMPS PAI INISNU Temanggung
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Cari berita..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:max-w-sm pl-11 pr-4 py-3 rounded-2xl text-sm outline-none"
              style={{
                background: "var(--card-bg)",
                border: "2px solid var(--border)",
                color: "var(--text)",
              }}
            />
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {newsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={activeCategory === cat
                  ? { background: "var(--dark-green)", color: "white" }
                  : { background: "var(--primary)", color: "var(--dark-green)" }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Menampilkan <span className="font-semibold" style={{ color: "var(--dark-green)" }}>{filtered.length}</span> berita
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((news, i) => (
                <NewsCard key={news.id} news={news} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">📭</div>
              <p className="font-heading font-semibold" style={{ color: "var(--text)" }}>
                Berita tidak ditemukan
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
