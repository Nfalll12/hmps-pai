"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/visi-misi", label: "Visi Misi" },
  { href: "/struktur", label: "Struktur" },
  { href: "/divisi", label: "Divisi" },
  { href: "/proker", label: "Proker" },
  { href: "/anggota", label: "Anggota" },
  { href: "/galeri", label: "Galeri" },
  { href: "/berita", label: "Berita" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass shadow-sm py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "var(--dark-green)" }}>
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <div className="leading-tight">
            <p className="font-heading font-600 text-sm" style={{ color: "var(--dark-green)" }}>
              HMPS PAI
            </p>
            <p className="text-xs" style={{ color: "var(--text-muted)", fontSize: "10px" }}>
              INISNU Temanggung
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-white"
                    : "hover:opacity-80"
                )}
                style={
                  isActive
                    ? { background: "var(--dark-green)", color: "white" }
                    : { color: "var(--text-muted)" }
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl transition-colors"
            style={{ background: "var(--primary)" }}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
            ) : (
              <Menu className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden"
            style={{ background: "var(--card-bg)", borderTop: "1px solid var(--border)" }}
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-2.5 rounded-xl text-sm font-medium text-center transition-all",
                      isActive ? "text-white" : ""
                    )}
                    style={
                      isActive
                        ? { background: "var(--dark-green)", color: "white" }
                        : { background: "var(--primary)", color: "var(--dark-green)" }
                    }
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
