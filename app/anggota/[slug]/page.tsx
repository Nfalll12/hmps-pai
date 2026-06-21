import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { members } from "@/data/members";
import Link from "next/link";
import { AtSign, X, Link2, Mail, ArrowLeft, BookOpen } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) return { title: "Anggota tidak ditemukan" };
  return { title: member.name, description: member.bio };
}

const divisionColors: Record<string, string> = {
  "Pengurus Inti": "#D8F3DC",
  "Akademik & Keilmuan": "#B7E4C7",
  "Sosial & Pengabdian": "#FFE8A1",
  "Media & Informasi": "#D4F0FF",
  "Minat & Bakat": "#FFD6E0",
};

export default async function MemberProfilePage({ params }: Props) {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) notFound();

  const bgColor = divisionColors[member.division] || "#D8F3DC";
  const otherMembers = members
    .filter((m) => m.slug !== member.slug && m.division === member.division)
    .slice(0, 3);

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        <Link
          href="/anggota"
          className="inline-flex items-center gap-2 text-sm hover:opacity-70 transition-opacity"
          style={{ color: "var(--dark-green)" }}
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Anggota
        </Link>
      </div>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div
            className="rounded-3xl overflow-hidden shadow-xl mb-12"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
          >
            {/* Header banner */}
            <div className="h-40 relative" style={{ background: bgColor }}>
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <span className="text-9xl font-heading font-bold">{member.nickname.charAt(0)}</span>
              </div>
            </div>

            <div className="px-8 pb-8 -mt-12 relative">
              {/* Avatar */}
              <div
                className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-heading font-bold shadow-xl mb-4"
                style={{ background: "var(--dark-green)", color: "white", border: "4px solid var(--card-bg)" }}
              >
                {member.nickname.charAt(0)}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-3xl font-heading font-bold mb-1" style={{ color: "var(--text)" }}>
                    {member.name}
                  </h1>
                  <p className="font-medium" style={{ color: "var(--dark-green)" }}>
                    {member.position}
                  </p>
                  <span
                    className="inline-block text-xs px-3 py-1 rounded-full mt-2"
                    style={{ background: bgColor, color: "var(--dark-green)" }}
                  >
                    {member.division}
                  </span>
                </div>
                <div className="flex gap-2">
                  {member.instagram && (
                    <a
                      href={`https://instagram.com/${member.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-2xl flex items-center justify-center transition-colors hover:opacity-80"
                      style={{ background: "var(--primary)" }}
                      aria-label="Instagram"
                    >
                      <AtSign className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
                    </a>
                  )}
                  {member.twitter && (
                    <a
                      href={`https://twitter.com/${member.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-2xl flex items-center justify-center transition-colors hover:opacity-80"
                      style={{ background: "var(--primary)" }}
                      aria-label="Twitter/X"
                    >
                      <X className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={`https://linkedin.com/in/${member.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-2xl flex items-center justify-center transition-colors hover:opacity-80"
                      style={{ background: "var(--primary)" }}
                      aria-label="LinkedIn"
                    >
                      <Link2 className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="w-10 h-10 rounded-2xl flex items-center justify-center transition-colors hover:opacity-80"
                      style={{ background: "var(--primary)" }}
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5" style={{ color: "var(--dark-green)" }} />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h2 className="font-heading font-semibold mb-3" style={{ color: "var(--text)" }}>Tentang</h2>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{member.bio}</p>
                  </div>

                  <div className="rounded-2xl p-5 relative" style={{ background: bgColor }}>
                    <span className="text-4xl absolute top-2 left-4 opacity-20 font-heading">&ldquo;</span>
                    <p className="text-sm italic font-medium pl-6" style={{ color: "var(--dark-green)" }}>
                      {member.quote}
                    </p>
                  </div>

                  {member.skills.length > 0 && (
                    <div>
                      <h2 className="font-heading font-semibold mb-3" style={{ color: "var(--text)" }}>Keahlian</h2>
                      <div className="flex flex-wrap gap-2">
                        {member.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-sm px-4 py-1.5 rounded-full"
                            style={{ background: "var(--primary)", color: "var(--dark-green)" }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl p-5" style={{ background: "var(--primary)" }}>
                    <h2 className="font-heading font-semibold mb-4" style={{ color: "var(--dark-green)" }}>Informasi</h2>
                    {[
                      { label: "NIM", value: member.nim },
                      { label: "Angkatan", value: member.angkatan },
                      { label: "Divisi", value: member.division },
                      { label: "Posisi", value: member.position },
                    ].map(({ label, value }) => (
                      <div key={label} className="py-2.5 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>{label}</p>
                        <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{value}</p>
                      </div>
                    ))}
                  </div>

                  {member.favoriteAyah && (
                    <div
                      className="rounded-2xl p-5 flex items-start gap-3"
                      style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                    >
                      <BookOpen className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--secondary)" }} />
                      <div>
                        <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Ayat Favorit</p>
                        <p className="text-sm font-medium" style={{ color: "var(--dark-green)" }}>{member.favoriteAyah}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Other members in same division */}
          {otherMembers.length > 0 && (
            <div className="pb-16">
              <h2 className="text-2xl font-heading font-bold mb-6" style={{ color: "var(--text)" }}>
                Rekan Divisi {member.division}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherMembers.map((m) => (
                  <Link key={m.id} href={`/anggota/${m.slug}`}>
                    <div
                      className="rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-all"
                      style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-heading font-bold shrink-0"
                        style={{ background: bgColor, color: "var(--dark-green)" }}
                      >
                        {m.nickname.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate" style={{ color: "var(--text)" }}>{m.name}</p>
                        <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{m.position}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
