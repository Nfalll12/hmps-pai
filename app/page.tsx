import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import StatsSection from "@/components/sections/StatsSection";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { NewsCard } from "@/components/cards/NewsCard";
import { programs } from "@/data/programs";
import { newsItems } from "@/data/news";
import Link from "next/link";
import { ArrowRight, Sparkles, Heart, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Beranda",
  description: "Selamat datang di HMPS PAI INISNU Temanggung",
};

export default function HomePage() {
  const featuredPrograms = programs.filter((p) => p.featured);
  const featuredNews = newsItems.filter((n) => n.featured).slice(0, 3);

  return (
    <>
      <Hero />
      <section className="py-20" style={{ background: "var(--primary)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium mb-3 flex items-center gap-2" style={{ color: "var(--dark-green)" }}>
                <Sparkles className="w-4 h-4" /> Tentang Kami
              </p>
              <h2 className="text-4xl font-heading font-bold mb-5" style={{ color: "var(--text)" }}>
                HMPS PAI — Rumah Mahasiswa Muslim 🏠
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                HMPS PAI INISNU Temanggung adalah organisasi kemahasiswaan yang mewadahi seluruh mahasiswa Program Studi Pendidikan Agama Islam. Kami hadir untuk membentuk generasi pendidik Islam yang cerdas, berakhlak, dan berdampak.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
                Dengan berbagai program kerja yang inovatif, kami terus berupaya menjadi katalisator perubahan positif di lingkungan kampus dan masyarakat.
              </p>
              <Link href="/tentang" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: "var(--dark-green)" }}>
                Selengkapnya <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: "📖", title: "Ilmiah", desc: "Berorientasi pada pengembangan ilmu pengetahuan Islam" },
                { emoji: "🤝", title: "Inklusif", desc: "Terbuka untuk semua mahasiswa PAI tanpa terkecuali" },
                { emoji: "💚", title: "Islami", desc: "Berlandaskan nilai-nilai Al-Quran dan As-Sunnah" },
                { emoji: "🚀", title: "Inovatif", desc: "Adaptif terhadap perkembangan zaman dan teknologi" },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl p-5 card-hover" style={{ background: "var(--card-bg)" }}>
                  <div className="text-3xl mb-3">{item.emoji}</div>
                  <p className="font-heading font-semibold mb-1" style={{ color: "var(--dark-green)" }}>{item.title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <StatsSection />
      <section className="py-20" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-sm font-medium mb-2 flex items-center gap-2" style={{ color: "var(--secondary)" }}>
                <Star className="w-4 h-4" /> Program Unggulan
              </p>
              <h2 className="text-4xl font-heading font-bold" style={{ color: "var(--text)" }}>Apa yang Kami Lakukan? 🌟</h2>
            </div>
            <Link href="/proker" className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: "var(--dark-green)" }}>
              Semua Program <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPrograms.slice(0, 3).map((program, i) => (
              <FeatureCard key={program.id} program={program} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "var(--primary)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-sm font-medium mb-2" style={{ color: "var(--dark-green)" }}>Terkini</p>
              <h2 className="text-4xl font-heading font-bold" style={{ color: "var(--text)" }}>Berita & Kegiatan 📰</h2>
            </div>
            <Link href="/berita" className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: "var(--dark-green)" }}>
              Semua Berita <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredNews.map((news, i) => (
              <NewsCard key={news.id} news={news} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "var(--dark-green)" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-5xl mb-6">🌿</div>
          <h2 className="text-4xl font-heading font-bold text-white mb-4">Bergabunglah Bersama Kami!</h2>
          <p className="text-lg text-white/80 leading-relaxed mb-8">
            Jadilah bagian dari keluarga besar HMPS PAI INISNU Temanggung. Bersama kami, kembangkan potensimu, perluas wawasanmu, dan berkontribusi untuk Islam dan bangsa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontak" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base transition-all hover:opacity-90" style={{ background: "var(--accent)", color: "#78350f" }}>
              <Heart className="w-5 h-5" /> Daftar Sekarang
            </Link>
            <Link href="/anggota" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base bg-white/10 text-white hover:bg-white/20 transition-all">
              Lihat Anggota <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
