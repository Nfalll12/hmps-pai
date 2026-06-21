import type { Metadata } from "next";
import { members } from "@/data/members";

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description: "Struktur Organisasi HMPS PAI INISNU Temanggung",
};

const coreMembers = members.filter((m) => m.division === "Pengurus Inti");

export default function StrukturPage() {
  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">🏛️</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Struktur Organisasi
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Pengurus HMPS PAI INISNU Temanggung Periode 2023/2024
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Org chart visual */}
          <div className="mb-16">
            {/* Top - Ketua */}
            <div className="flex justify-center mb-6">
              <div className="rounded-3xl p-6 text-center w-64 shadow-lg"
                style={{ background: "var(--dark-green)" }}>
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl font-heading font-bold text-white mx-auto mb-3">
                  F
                </div>
                <p className="text-sm text-white/70 mb-1">Ketua Umum</p>
                <p className="font-heading font-semibold text-white">Ahmad Fauzan H.</p>
              </div>
            </div>

            {/* Connector */}
            <div className="flex justify-center mb-6">
              <div className="w-0.5 h-8" style={{ background: "var(--secondary)" }} />
            </div>

            {/* Wakil + Sekretaris + Bendahara */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 max-w-3xl mx-auto">
              {coreMembers.filter(m => m.position !== "Ketua Umum").map((m) => (
                <div key={m.id} className="rounded-2xl p-5 text-center"
                  style={{ background: "var(--primary)", border: "2px solid var(--secondary)" }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-heading font-bold mx-auto mb-2"
                    style={{ background: "var(--dark-green)", color: "white" }}>
                    {m.nickname.charAt(0)}
                  </div>
                  <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>{m.position}</p>
                  <p className="font-heading font-semibold text-sm" style={{ color: "var(--text)" }}>{m.name}</p>
                </div>
              ))}
            </div>

            {/* Connector */}
            <div className="flex justify-center mb-6">
              <div className="w-0.5 h-8" style={{ background: "var(--secondary)" }} />
            </div>

            {/* Divisions */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "Akademik & Keilmuan", emoji: "📚", head: "Farhan Naufal A." },
                { name: "Sosial & Pengabdian", emoji: "❤️", head: "Dimas Prayoga S." },
                { name: "Media & Informasi", emoji: "📱", head: "Ilham Barokah P." },
                { name: "Minat & Bakat", emoji: "🌟", head: "Fahmi Abdurrahman S." },
              ].map((div) => (
                <div key={div.name} className="rounded-2xl p-4 text-center"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                  <div className="text-2xl mb-2">{div.emoji}</div>
                  <p className="font-heading font-semibold text-xs mb-1" style={{ color: "var(--dark-green)" }}>
                    {div.name}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{div.head}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Full list */}
          <div>
            <h2 className="text-3xl font-heading font-bold mb-8 text-center" style={{ color: "var(--dark-green)" }}>
              Daftar Lengkap Pengurus 📋
            </h2>
            <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
              <div className="grid grid-cols-3 gap-4 px-6 py-4 text-xs font-semibold"
                style={{ background: "var(--dark-green)", color: "white" }}>
                <span>Nama</span>
                <span>Jabatan</span>
                <span>Divisi</span>
              </div>
              {members.map((m, i) => (
                <div key={m.id} className="grid grid-cols-3 gap-4 px-6 py-4 text-sm border-t"
                  style={{ background: i % 2 === 0 ? "var(--card-bg)" : "var(--primary)", borderColor: "var(--border)" }}>
                  <span className="font-medium" style={{ color: "var(--text)" }}>{m.name}</span>
                  <span style={{ color: "var(--text-muted)" }}>{m.position}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full w-fit" 
                    style={{ background: "var(--primary)", color: "var(--dark-green)" }}>
                    {m.division}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
