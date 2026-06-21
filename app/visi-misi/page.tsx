import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visi & Misi",
  description: "Visi dan Misi HMPS PAI INISNU Temanggung",
};

export default function VisiMisiPage() {
  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">🌿</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Visi & Misi
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Arah dan tujuan perjalanan HMPS PAI INISNU Temanggung
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Visi */}
          <div className="mb-16">
            <div className="rounded-3xl p-10 text-center mb-8"
              style={{ background: "var(--dark-green)" }}>
              <p className="text-sm text-white/70 mb-3 font-medium">VISI</p>
              <h2 className="text-2xl lg:text-3xl font-heading font-bold text-white leading-relaxed">
                &ldquo;Menjadi organisasi kemahasiswaan yang unggul, inovatif, dan berjiwa 
                Islami dalam mencetak generasi pendidik agama Islam yang profesional, 
                berakhlakul karimah, dan berdampak bagi masyarakat.&rdquo;
              </h2>
            </div>
          </div>

          {/* Misi */}
          <div className="mb-16">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center" style={{ color: "var(--dark-green)" }}>
              Misi Kami 🎯
            </h2>
            <div className="space-y-4">
              {[
                {
                  no: "01",
                  title: "Pengembangan Akademik",
                  desc: "Memfasilitasi pengembangan ilmu pengetahuan keislaman melalui kajian, seminar, dan diskusi ilmiah yang berkelanjutan.",
                },
                {
                  no: "02",
                  title: "Pemberdayaan Anggota",
                  desc: "Menggali dan mengembangkan potensi anggota dalam bidang akademik, keterampilan, dan kepemimpinan.",
                },
                {
                  no: "03",
                  title: "Pengabdian Masyarakat",
                  desc: "Aktif berkontribusi dalam kegiatan sosial dan dakwah untuk memberikan manfaat nyata bagi masyarakat sekitar.",
                },
                {
                  no: "04",
                  title: "Penguatan Ukhuwah",
                  desc: "Membangun dan mempererat hubungan persaudaraan Islamiah di antara seluruh anggota dan alumni.",
                },
                {
                  no: "05",
                  title: "Inovasi Digital",
                  desc: "Memanfaatkan teknologi informasi untuk memperluas jangkauan dakwah dan meningkatkan kualitas program.",
                },
                {
                  no: "06",
                  title: "Tata Kelola Organisasi",
                  desc: "Menjalankan organisasi secara profesional, transparan, dan akuntabel berdasarkan prinsip good governance.",
                },
              ].map((item) => (
                <div key={item.no} className="flex gap-6 rounded-2xl p-6"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                  <span className="text-3xl font-heading font-bold shrink-0"
                    style={{ color: "var(--secondary)" }}>
                    {item.no}
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-2" style={{ color: "var(--text)" }}>
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Motto */}
          <div className="rounded-3xl p-10 text-center" style={{ background: "var(--accent)" }}>
            <p className="text-sm font-medium mb-3" style={{ color: "#78350f" }}>MOTTO</p>
            <h2 className="text-3xl font-heading font-bold mb-3" style={{ color: "#78350f" }}>
              &ldquo;Ilmu, Akhlak, Karya&rdquo;
            </h2>
            <p className="text-sm" style={{ color: "#92400e" }}>
              Tiga pilar yang menjadi landasan setiap langkah HMPS PAI dalam berkhidmat
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
