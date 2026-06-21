"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, AtSign, X, Video, Send, CheckCircle } from "lucide-react";

export default function KontakPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="py-16" style={{ background: "var(--primary)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">📬</div>
          <h1 className="text-5xl font-heading font-bold mb-4" style={{ color: "var(--text)" }}>
            Hubungi Kami
          </h1>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Ada pertanyaan, saran, atau ingin bergabung? Jangan ragu menghubungi kami!
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6" style={{ color: "var(--text)" }}>
                  Informasi Kontak 📍
                </h2>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, title: "Alamat", value: "Jl. Pahlawan No.3, Temanggung, Jawa Tengah 56218", href: "https://maps.google.com" },
                    { icon: Phone, title: "WhatsApp", value: "+62 812-3456-7890", href: "https://wa.me/6281234567890" },
                    { icon: Mail, title: "Email", value: "hmps.pai@inisnu.ac.id", href: "mailto:hmps.pai@inisnu.ac.id" },
                  ].map(({ icon: Icon, title, value, href }) => (
                    <a
                      key={title}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 rounded-2xl transition-all hover:shadow-md group"
                      style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                    >
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--primary)" }}>
                        <Icon className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
                      </div>
                      <div>
                        <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-muted)" }}>{title}</p>
                        <p className="text-sm font-medium group-hover:opacity-80 transition-opacity" style={{ color: "var(--text)" }}>
                          {value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social media */}
              <div>
                <h3 className="font-heading font-semibold mb-4" style={{ color: "var(--text)" }}>Media Sosial 🌐</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: AtSign, label: "Instagram", handle: "@hmps.pai.inisnu", color: "#E8D5FF" },
                    { icon: X, label: "Twitter/X", handle: "@hmps_pai", color: "#D4F0FF" },
                    { icon: Video, label: "YouTube", handle: "HMPS PAI TV", color: "#FFD6E0" },
                  ].map(({ icon: Icon, label, handle, color }) => (
                    <div
                      key={label}
                      className="p-4 rounded-2xl text-center cursor-pointer hover:shadow-md transition-all"
                      style={{ background: color }}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: "var(--dark-green)" }} />
                      <p className="text-xs font-semibold mb-0.5" style={{ color: "var(--dark-green)" }}>{label}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{handle}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Office hours */}
              <div className="rounded-2xl p-6" style={{ background: "var(--primary)" }}>
                <h3 className="font-heading font-semibold mb-4" style={{ color: "var(--dark-green)" }}>🕐 Jam Operasional</h3>
                {[
                  { hari: "Senin – Jumat", jam: "08.00 – 16.00 WIB" },
                  { hari: "Sabtu", jam: "09.00 – 13.00 WIB" },
                  { hari: "Minggu & Hari Besar", jam: "Tutup" },
                ].map(({ hari, jam }) => (
                  <div key={hari} className="flex justify-between py-2.5 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                    <span className="text-sm" style={{ color: "var(--text-muted)" }}>{hari}</span>
                    <span className="text-sm font-medium" style={{ color: "var(--dark-green)" }}>{jam}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6" style={{ color: "var(--text)" }}>Kirim Pesan ✉️</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-3xl p-12 text-center"
                  style={{ background: "var(--primary)" }}
                >
                  <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: "var(--dark-green)" }} />
                  <h3 className="text-2xl font-heading font-bold mb-2" style={{ color: "var(--dark-green)" }}>
                    Pesan Terkirim! 🎉
                  </h3>
                  <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
                    Terima kasih telah menghubungi kami. Kami akan merespons dalam 1–2 hari kerja.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="px-6 py-3 rounded-2xl text-sm font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: "var(--dark-green)" }}
                  >
                    Kirim Pesan Lain
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {[
                    { id: "name", label: "Nama Lengkap", type: "text", placeholder: "Ahmad Fauzan" },
                    { id: "email", label: "Email", type: "email", placeholder: "ahmad@email.com" },
                    { id: "subject", label: "Subjek", type: "text", placeholder: "Pertanyaan tentang HMPS PAI" },
                  ].map(({ id, label, type, placeholder }) => (
                    <div key={id}>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text)" }}>{label}</label>
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl text-sm outline-none transition-all"
                        style={{ background: "var(--card-bg)", border: "2px solid var(--border)", color: "var(--text)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--secondary)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text)" }}>Pesan</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tulis pesanmu di sini..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl text-sm outline-none transition-all resize-none"
                      style={{ background: "var(--card-bg)", border: "2px solid var(--border)", color: "var(--text)" }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--secondary)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-2xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                    style={{ background: "var(--dark-green)" }}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      <><Send className="w-4 h-4" /> Kirim Pesan</>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
