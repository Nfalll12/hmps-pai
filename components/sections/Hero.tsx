"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ background: "var(--bg)" }}>
      
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-80 h-80 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--primary)" }} />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--accent)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--secondary)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ background: "var(--primary)", color: "var(--dark-green)" }}
            >
              <Sparkles className="w-4 h-4" />
              HMPS PAI INISNU Temanggung
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-6"
              style={{ color: "var(--text)" }}>
              Tumbuh{" "}
              <span className="relative">
                <span style={{ color: "var(--dark-green)" }}>Bersama</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute bottom-1 left-0 right-0 h-2 rounded-full origin-left opacity-40"
                  style={{ background: "var(--accent)" }}
                />
              </span>
              <br />
              dalam Ilmu &{" "}
              <span style={{ color: "var(--secondary)" }}>Iman</span>
            </h1>

            <p className="text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: "var(--text-muted)" }}>
              Wadah mahasiswa Pendidikan Agama Islam INISNU Temanggung untuk 
              belajar, berkarya, dan berkhidmat. Bersama kami, setiap langkah 
              adalah ibadah. 🌿
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/tentang"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold text-white transition-all shadow-lg"
                  style={{ background: "var(--dark-green)" }}
                >
                  Kenali Kami
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/proker"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold transition-all"
                  style={{ background: "var(--primary)", color: "var(--dark-green)" }}
                >
                  Program Kami
                </Link>
              </motion.div>
            </div>

            {/* Stats row */}
            <div className="flex gap-8 mt-10 pt-10 border-t" style={{ borderColor: "var(--border)" }}>
              {[
                { value: "120+", label: "Anggota Aktif" },
                { value: "15+", label: "Program Kerja" },
                { value: "5+", label: "Divisi" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-heading font-bold" style={{ color: "var(--dark-green)" }}>
                    {value}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: "var(--primary)" }}
            >
              <div className="h-72 flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="text-7xl mb-4">🕌</div>
                  <p className="font-heading text-2xl font-bold" style={{ color: "var(--dark-green)" }}>
                    اقْرَأْ بِاسْمِ رَبِّكَ
                  </p>
                  <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>
                    Bacalah dengan (menyebut) nama Tuhanmu
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--secondary)" }}>
                    QS. Al-Alaq: 1
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-6 -right-6 px-4 py-3 rounded-2xl shadow-lg z-20"
              style={{ background: "var(--card-bg)" }}
            >
              <p className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>Kajian Rutin</p>
              <p className="text-lg font-heading font-bold" style={{ color: "var(--dark-green)" }}>
                Setiap Rabu 🌙
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0], rotate: [2, -2, 2] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-6 px-4 py-3 rounded-2xl shadow-lg z-20"
              style={{ background: "var(--accent)" }}
            >
              <p className="text-xs font-medium text-amber-800">Anggota Baru</p>
              <p className="text-lg font-heading font-bold text-amber-900">
                Bergabung! ✨
              </p>
            </motion.div>

            {/* Dots decoration */}
            <div className="absolute top-1/2 right-0 translate-x-8 -translate-y-1/2 grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ background: "var(--secondary)", opacity: 0.4 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>Scroll ke bawah</p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 flex items-start justify-center p-1"
          style={{ borderColor: "var(--secondary)" }}
        >
          <div className="w-1 h-2 rounded-full" style={{ background: "var(--secondary)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
