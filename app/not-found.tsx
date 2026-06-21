import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: "var(--bg)" }}
    >
      {/* Big 404 */}
      <div className="relative mb-8">
        <p
          className="text-[10rem] font-heading font-bold leading-none select-none opacity-10"
          style={{ color: "var(--dark-green)" }}
        >
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl float">🔍</div>
        </div>
      </div>

      <div
        className="inline-block px-4 py-2 rounded-full text-xs font-medium mb-4"
        style={{ background: "var(--primary)", color: "var(--dark-green)" }}
      >
        Halaman Tidak Ditemukan
      </div>

      <h1
        className="text-4xl font-heading font-bold mb-4"
        style={{ color: "var(--text)" }}
      >
        Halaman ini belum ada
      </h1>

      <p
        className="text-base max-w-md mb-2 leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        Sepertinya halaman yang kamu cari tidak ada atau sudah dipindahkan.
      </p>

      <p className="text-sm mb-8" style={{ color: "var(--secondary)" }}>
        &ldquo;Sesungguhnya sesudah kesulitan itu ada kemudahan.&rdquo; — QS. Al-Insyirah: 6
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: "var(--dark-green)" }}
        >
          <Home className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
        <Link
          href="/berita"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all"
          style={{ background: "var(--primary)", color: "var(--dark-green)" }}
        >
          <Search className="w-4 h-4" />
          Lihat Berita
        </Link>
      </div>

      {/* Quick links */}
      <div className="mt-12">
        <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
          Halaman yang mungkin kamu cari:
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            { href: "/tentang", label: "Tentang" },
            { href: "/anggota", label: "Anggota" },
            { href: "/proker", label: "Program Kerja" },
            { href: "/galeri", label: "Galeri" },
            { href: "/kontak", label: "Kontak" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs transition-all hover:opacity-80"
              style={{ background: "var(--border)", color: "var(--text-muted)" }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
