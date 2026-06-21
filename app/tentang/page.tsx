import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang HMPS PAI",
  description: "Mengenal lebih dekat HMPS PAI INISNU Temanggung",
};

export default function TentangPage() {
  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">🕌</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Tentang HMPS PAI
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Mengenal lebih dekat organisasi kemahasiswaan Pendidikan Agama Islam INISNU Temanggung
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-4" style={{ color: "var(--dark-green)" }}>
                Apa itu HMPS PAI? 🤔
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                HMPS PAI (Himpunan Mahasiswa Program Studi Pendidikan Agama Islam) INISNU Temanggung 
                adalah organisasi intra kampus yang mewadahi seluruh mahasiswa aktif Program Studi 
                Pendidikan Agama Islam di Institut Islam Nahdlatul Ulama (INISNU) Temanggung.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                Organisasi ini berdiri sebagai jembatan antara mahasiswa, program studi, dan masyarakat 
                dalam mewujudkan cita-cita bersama: melahirkan generasi pendidik Islam yang profesional, 
                berakhlak mulia, dan berdampak positif bagi umat.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Dibentuk dengan semangat kebersamaan dan nilai-nilai Ahlus Sunnah Wal Jamaah, HMPS PAI 
                terus bertransformasi menjadi organisasi yang relevan, inovatif, dan inspiratif.
              </p>
            </div>
            <div className="rounded-3xl p-8" style={{ background: "var(--primary)" }}>
              <h3 className="text-xl font-heading font-bold mb-6" style={{ color: "var(--dark-green)" }}>
                Profil Singkat 📋
              </h3>
              {[
                { label: "Nama Resmi", value: "HMPS PAI INISNU Temanggung" },
                { label: "Berdiri", value: "2005" },
                { label: "Induk Organisasi", value: "INISNU Temanggung" },
                { label: "Alamat", value: "Jl. Pahlawan No.3, Temanggung, Jawa Tengah" },
                { label: "Email", value: "hmps.pai@inisnu.ac.id" },
                { label: "Status", value: "Aktif" },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-4 py-3 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                  <span className="text-sm font-medium w-40 shrink-0" style={{ color: "var(--text-muted)" }}>{label}</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* History */}
          <div className="mb-16">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center" style={{ color: "var(--dark-green)" }}>
              Perjalanan Kami ✨
            </h2>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ background: "var(--secondary)" }} />
              {[
                { year: "2005", title: "Kelahiran HMPS PAI", desc: "HMPS PAI didirikan sebagai wadah mahasiswa PAI INISNU dalam berorganisasi dan berdakwah." },
                { year: "2010", title: "Ekspansi Program", desc: "Program kajian rutin dan bakti sosial mulai dirintis, menjadi ciri khas HMPS PAI." },
                { year: "2015", title: "Prestasi Nasional", desc: "Pertama kali meraih juara di lomba tingkat nasional bidang pendidikan Islam." },
                { year: "2020", title: "Era Digital", desc: "Transformasi digital, HMPS PAI mulai aktif di media sosial dan menyelenggarakan webinar." },
                { year: "2023", title: "HMPS PAI Kini", desc: "Dengan 120+ anggota aktif, 5 divisi, dan 15+ program kerja per periode, HMPS PAI semakin berdampak." },
              ].map((item, i) => (
                <div key={item.year} className="relative flex gap-6 pb-8 ml-6">
                  <div className="absolute -left-3 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center"
                    style={{ background: "var(--dark-green)" }}>
                  </div>
                  <div className="ml-6 rounded-2xl p-5 flex-1" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    <span className="text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block"
                      style={{ background: "var(--primary)", color: "var(--dark-green)" }}>
                      {item.year}
                    </span>
                    <h3 className="font-heading font-semibold text-base mb-2" style={{ color: "var(--text)" }}>
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div id="faq">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center" style={{ color: "var(--dark-green)" }}>
              Nilai-nilai Kami 💎
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { emoji: "🕌", title: "Ketauhidan", desc: "Segala aktivitas berlandaskan pada keimanan kepada Allah SWT" },
                { emoji: "📚", title: "Keilmuan", desc: "Mencari dan menyebarkan ilmu yang bermanfaat" },
                { emoji: "🤲", title: "Ukhuwah", desc: "Mempererat tali persaudaraan sesama Muslim" },
                { emoji: "⚖️", title: "Keadilan", desc: "Berlaku adil dalam setiap keputusan dan tindakan" },
                { emoji: "🌱", title: "Kebermanfaatan", desc: "Selalu berupaya memberi manfaat kepada sesama" },
                { emoji: "🔥", title: "Semangat", desc: "Konsisten dan bersemangat dalam menjalankan amanah" },
              ].map((val) => (
                <div key={val.title} className="rounded-2xl p-6 text-center card-hover"
                  style={{ background: "var(--primary)" }}>
                  <div className="text-4xl mb-3">{val.emoji}</div>
                  <h3 className="font-heading font-semibold mb-2" style={{ color: "var(--dark-green)" }}>{val.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
