"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems, galleryCategories, type GalleryCategory } from "@/data/gallery";
import { GalleryCard } from "@/components/cards/GalleryCard";
import { Grid, Layout } from "lucide-react";

const rotations = [-3, 2, -1, 3, -2, 1, -3, 2, -1];

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "Semua">("Semua");
  const [view, setView] = useState<"grid" | "polaroid">("grid");

  const filtered = activeCategory === "Semua"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">📸</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Galeri Kegiatan
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Kumpulan momen berharga perjalanan HMPS PAI INISNU Temanggung
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            {/* Category filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("Semua")}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={activeCategory === "Semua"
                  ? { background: "var(--dark-green)", color: "white" }
                  : { background: "var(--primary)", color: "var(--dark-green)" }
                }
              >
                Semua ({galleryItems.length})
              </button>
              {galleryCategories.map((cat) => {
                const count = galleryItems.filter((i) => i.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                    style={activeCategory === cat
                      ? { background: "var(--dark-green)", color: "white" }
                      : { background: "var(--primary)", color: "var(--dark-green)" }
                    }
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* View toggle */}
            <div className="flex gap-2 p-1 rounded-xl" style={{ background: "var(--primary)" }}>
              <button
                onClick={() => setView("grid")}
                className="p-2 rounded-lg transition-all"
                style={view === "grid" ? { background: "var(--dark-green)", color: "white" } : { color: "var(--dark-green)" }}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView("polaroid")}
                className="p-2 rounded-lg transition-all"
                style={view === "polaroid" ? { background: "var(--dark-green)", color: "white" } : { color: "var(--dark-green)" }}
              >
                <Layout className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results */}
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Menampilkan <span className="font-semibold" style={{ color: "var(--dark-green)" }}>{filtered.length}</span> foto
          </p>

          <AnimatePresence mode="wait">
            {view === "polaroid" ? (
              <motion.div
                key="polaroid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-wrap gap-8 justify-center py-8"
                style={{ background: "var(--primary)", borderRadius: "24px", padding: "40px 20px" }}
              >
                {filtered.map((item, i) => (
                  <div key={item.id} className="w-48">
                    <GalleryCard
                      item={item}
                      index={i}
                      variant="polaroid"
                      rotation={rotations[i % rotations.length]}
                    />
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4"
              >
                {filtered.map((item, i) => (
                  <div key={item.id} className="break-inside-avoid">
                    <GalleryCard item={item} index={i} variant="card" />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🖼️</div>
              <p className="font-heading font-semibold" style={{ color: "var(--text)" }}>
                Belum ada foto dalam kategori ini
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
