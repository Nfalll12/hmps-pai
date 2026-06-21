import type { Metadata } from "next";
import { DivisionCard, DivisionData } from "@/components/cards/DivisionCard";

export const metadata: Metadata = {
  title: "Divisi",
  description: "Divisi-divisi dalam HMPS PAI INISNU Temanggung",
};

const divisions: DivisionData[] = [
  {
    id: "1",
    name: "Akademik & Keilmuan",
    description: "Divisi yang berfokus pada peningkatan kualitas akademik dan wawasan keilmuan Islam anggota HMPS PAI melalui berbagai kegiatan edukatif.",
    programs: ["Kajian Rutin Mingguan", "Seminar Pendidikan Islam", "Bedah Buku Islam", "Diskusi Ilmiah"],
    memberCount: 8,
    color: "#D8F3DC",
    emoji: "📚",
    head: "Farhan Naufal Aziz",
  },
  {
    id: "2",
    name: "Sosial & Pengabdian",
    description: "Divisi yang bergerak dalam bidang sosial kemasyarakatan dan pengabdian kepada masyarakat sebagai wujud dakwah bil hal.",
    programs: ["Bakti Sosial Ramadan", "Santunan Anak Yatim", "Kunjungan Panti", "Bazar Amal"],
    memberCount: 6,
    color: "#FFD6E0",
    emoji: "❤️",
    head: "Dimas Prayoga Santosa",
  },
  {
    id: "3",
    name: "Media & Informasi",
    description: "Divisi yang mengelola identitas digital dan komunikasi HMPS PAI, termasuk media sosial, konten kreatif, dan dokumentasi.",
    programs: ["Pengelolaan Medsos", "Produksi Konten Islami", "Dokumentasi Kegiatan", "Newsletter HMPS"],
    memberCount: 6,
    color: "#D4F0FF",
    emoji: "📱",
    head: "Ilham Barokah Putra",
  },
  {
    id: "4",
    name: "Minat & Bakat",
    description: "Divisi yang memfasilitasi pengembangan bakat dan minat anggota dalam bidang seni, olahraga, dan kegiatan kreatif bernuansa Islami.",
    programs: ["Festival Islami", "Lomba MTQ Internal", "Training Kaligrafi", "Pentas Seni"],
    memberCount: 6,
    color: "#FFE8A1",
    emoji: "🌟",
    head: "Fahmi Abdurrahman Siddiq",
  },
];

export default function DivisiPage() {
  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">🗂️</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Divisi HMPS PAI
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Empat divisi yang bekerja bersama mewujudkan visi HMPS PAI
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {divisions.map((div, i) => (
              <DivisionCard key={div.id} division={div} index={i} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl p-10 text-center"
            style={{ background: "var(--dark-green)" }}>
            <div className="text-4xl mb-4">🌿</div>
            <h2 className="text-2xl font-heading font-bold text-white mb-3">
              Ingin Bergabung di Divisi Kami?
            </h2>
            <p className="text-white/80 mb-6 text-sm">
              Setiap divisi terbuka untuk mahasiswa PAI yang ingin berkontribusi
            </p>
            <a href="/kontak" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm transition-all hover:opacity-90"
              style={{ background: "var(--accent)", color: "#78350f" }}>
              Hubungi Kami ✨
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
