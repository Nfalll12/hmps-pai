"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: "var(--bg)" }}
    >
      <div className="text-7xl mb-6">😔</div>

      <div
        className="inline-block px-4 py-2 rounded-full text-xs font-medium mb-4"
        style={{ background: "var(--primary)", color: "var(--dark-green)" }}
      >
        Terjadi Kesalahan
      </div>

      <h1
        className="text-4xl font-heading font-bold mb-4"
        style={{ color: "var(--text)" }}
      >
        Oops, ada yang salah!
      </h1>

      <p
        className="text-base max-w-md mb-8 leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        Halaman ini mengalami masalah. Coba muat ulang atau kembali ke beranda.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: "var(--dark-green)" }}
        >
          <RefreshCcw className="w-4 h-4" />
          Coba Lagi
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all"
          style={{ background: "var(--primary)", color: "var(--dark-green)" }}
        >
          <Home className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
