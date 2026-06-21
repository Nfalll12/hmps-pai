import Link from "next/link";
import { BookOpen, AtSign, X, Video, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = [
  {
    title: "Organisasi",
    links: [
      { href: "/tentang", label: "Tentang HMPS" },
      { href: "/visi-misi", label: "Visi & Misi" },
      { href: "/struktur", label: "Struktur Org." },
      { href: "/divisi", label: "Divisi" },
    ],
  },
  {
    title: "Kegiatan",
    links: [
      { href: "/proker", label: "Program Kerja" },
      { href: "/galeri", label: "Galeri" },
      { href: "/berita", label: "Berita" },
      { href: "/anggota", label: "Anggota" },
    ],
  },
  {
    title: "Info",
    links: [
      { href: "/kontak", label: "Kontak" },
      { href: "/tentang#faq", label: "FAQ" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--dark-green)", color: "white" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-heading font-semibold text-lg">HMPS PAI</p>
                <p className="text-xs text-white/70">INISNU Temanggung</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-6 max-w-xs">
              Himpunan Mahasiswa Program Studi Pendidikan Agama Islam INISNU Temanggung —
              tempat tumbuh, belajar, dan berkhidmat bersama.
            </p>
            <div className="flex gap-3">
              {[
                { icon: AtSign, href: "#", label: "Instagram" },
                { icon: X, href: "#", label: "Twitter/X" },
                { icon: Video, href: "#", label: "YouTube" },
                { icon: Mail, href: "#", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <p className="font-heading font-semibold text-sm mb-4 text-white/90">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <p className="font-heading font-semibold text-sm mb-4 text-white/90">Lokasi</p>
            <ul className="space-y-3">
              <li className="flex gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Jl. Pahlawan No.3, Temanggung, Jawa Tengah 56218</span>
              </li>
              <li className="flex gap-2 text-sm text-white/70">
                <Phone className="w-4 h-4 shrink-0 mt-0.5" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex gap-2 text-sm text-white/70">
                <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                <span>hmps.pai@inisnu.ac.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50">
            © 2024 HMPS PAI INISNU Temanggung. Dibuat dengan ❤️ untuk dakwah.
          </p>
          <p className="text-xs text-white/50">
            Kampus Islami, Ilmiah, Inklusif
          </p>
        </div>
      </div>
    </footer>
  );
}
