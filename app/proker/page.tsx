import type { Metadata } from "next";
import { programs } from "@/data/programs";
import { Calendar, MapPin, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Program Kerja",
  description: "Program Kerja HMPS PAI INISNU Temanggung",
};

const categoryColors: Record<string, { bg: string; text: string; label: string }> = {
  rutin: { bg: "#D8F3DC", text: "#1b4332", label: "Rutin" },
  tahunan: { bg: "#FFD166", text: "#78350f", label: "Tahunan" },
  insidental: { bg: "#D4F0FF", text: "#0c4a6e", label: "Insidental" },
};

const iconMap: Record<string, string> = {
  BookOpen: "📚",
  Heart: "❤️",
  Users: "👥",
  Star: "⭐",
  Trophy: "🏆",
};

export default function ProkerPage() {
  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">📋</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Program Kerja
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Berbagai program nyata yang kami jalankan untuk mahasiswa dan masyarakat
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Category filter display */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {Object.entries(categoryColors).map(([key, val]) => (
              <span key={key} className="px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: val.bg, color: val.text }}>
                {val.label}
              </span>
            ))}
          </div>

          <div className="space-y-6">
            {programs.map((program, i) => {
              const cat = categoryColors[program.category];
              return (
                <div key={program.id} id={program.slug}
                  className="rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                  <div className="grid lg:grid-cols-3">
                    {/* Color accent */}
                    <div className="h-48 lg:h-full flex items-center justify-center lg:col-span-1"
                      style={{ background: program.color }}>
                      <div className="text-center">
                        <div className="text-6xl mb-4">{iconMap[program.icon] || "✨"}</div>
                        <span className="text-xs font-medium px-3 py-1 rounded-full"
                          style={{ background: cat.bg, color: cat.text }}>
                          {cat.label}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:col-span-2">
                      <div className="flex flex-wrap items-start gap-3 mb-4">
                        <h2 className="text-2xl font-heading font-bold" style={{ color: "var(--text)" }}>
                          {program.title}
                        </h2>
                        {program.featured && (
                          <span className="text-xs px-3 py-1 rounded-full font-medium"
                            style={{ background: "var(--accent)", color: "#78350f" }}>
                            ⭐ Unggulan
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-medium mb-4" style={{ color: "var(--dark-green)" }}>
                        {program.division}
                      </p>

                      <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                        {program.longDescription}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-2">
                          <Calendar className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--secondary)" }} />
                          <div>
                            <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-muted)" }}>Jadwal</p>
                            <p className="text-sm" style={{ color: "var(--text)" }}>{program.schedule}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--secondary)" }} />
                          <div>
                            <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-muted)" }}>Lokasi</p>
                            <p className="text-sm" style={{ color: "var(--text)" }}>{program.location}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {program.tags.map((tag) => (
                          <span key={tag} className="text-xs px-3 py-1 rounded-full"
                            style={{ background: "var(--primary)", color: "var(--dark-green)" }}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
