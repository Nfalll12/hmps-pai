import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsItems } from "@/data/news";
import { NewsCard } from "@/components/cards/NewsCard";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const news = newsItems.find((n) => n.slug === slug);
  if (!news) return { title: "Berita tidak ditemukan" };
  return {
    title: news.title,
    description: news.excerpt,
  };
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  Kegiatan: { bg: "#D8F3DC", text: "#1b4332" },
  Prestasi: { bg: "#FFD166", text: "#78350f" },
  Akademik: { bg: "#D4F0FF", text: "#0c4a6e" },
  Organisasi: { bg: "#FFD6E0", text: "#9d174d" },
};

export default async function BeritaDetailPage({ params }: Props) {
  const { slug } = await params;
  const news = newsItems.find((n) => n.slug === slug);
  if (!news) notFound();

  const colors = categoryColors[news.category] || { bg: "#D8F3DC", text: "#1b4332" };
  const related = newsItems.filter((n) => n.slug !== news.slug && n.category === news.category).slice(0, 3);

  // Simple markdown-like renderer
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i].trim();

      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={i} className="text-3xl font-heading font-bold mb-6 mt-8 first:mt-0" style={{ color: "var(--text)" }}>
            {line.slice(2)}
          </h1>
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={i} className="text-2xl font-heading font-semibold mb-4 mt-8" style={{ color: "var(--dark-green)" }}>
            {line.slice(3)}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={i} className="text-xl font-heading font-semibold mb-3 mt-6" style={{ color: "var(--text)" }}>
            {line.slice(4)}
          </h3>
        );
      } else if (line.startsWith("> ")) {
        elements.push(
          <blockquote key={i} className="border-l-4 pl-5 py-2 my-6 rounded-r-2xl italic"
            style={{ borderColor: "var(--secondary)", background: "var(--primary)", color: "var(--text-muted)" }}>
            {line.slice(2)}
          </blockquote>
        );
      } else if (line.match(/^\d+\.\s/)) {
        const listItems = [];
        while (i < lines.length && lines[i].trim().match(/^\d+\.\s/)) {
          listItems.push(lines[i].trim().replace(/^\d+\.\s/, ""));
          i++;
        }
        elements.push(
          <ol key={`ol-${i}`} className="list-decimal list-inside space-y-2 my-4 ml-4">
            {listItems.map((item, j) => (
              <li key={j} className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {item.replace(/\*\*(.*?)\*\*/g, "$1")}
              </li>
            ))}
          </ol>
        );
        continue;
      } else if (line.startsWith("- ")) {
        const listItems = [];
        while (i < lines.length && lines[i].trim().startsWith("- ")) {
          listItems.push(lines[i].trim().slice(2));
          i++;
        }
        elements.push(
          <ul key={`ul-${i}`} className="space-y-2 my-4 ml-4">
            {listItems.map((item, j) => (
              <li key={j} className="flex items-start gap-2 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: "var(--secondary)" }} />
                {item}
              </li>
            ))}
          </ul>
        );
        continue;
      } else if (line.length > 0) {
        // Handle bold **text**
        const parts = line.split(/\*\*(.*?)\*\*/g);
        const rendered = parts.map((part, j) =>
          j % 2 === 1 ? <strong key={j} style={{ color: "var(--text)", fontWeight: 600 }}>{part}</strong> : part
        );
        elements.push(
          <p key={i} className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
            {rendered}
          </p>
        );
      }
      i++;
    }
    return elements;
  };

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <Link href="/berita" className="inline-flex items-center gap-2 text-sm hover:opacity-70 transition-opacity mb-8"
          style={{ color: "var(--dark-green)" }}>
          <ArrowLeft className="w-4 h-4" /> Kembali ke Berita
        </Link>

        <article>
          {/* Hero */}
          <div className="rounded-3xl overflow-hidden mb-10"
            style={{ background: colors.bg }}>
            <div className="h-64 flex items-center justify-center">
              <span className="text-8xl opacity-40">📰</span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm" style={{ color: "var(--text-muted)" }}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium text-xs"
              style={{ background: colors.bg, color: colors.text }}>
              <Tag className="w-3 h-3" /> {news.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {formatDate(news.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {news.readTime} menit baca
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" /> {news.author}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {news.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full"
                style={{ background: "var(--primary)", color: "var(--dark-green)" }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Content */}
          <div className="prose-custom">
            {renderContent(news.content)}
          </div>

          {/* Author card */}
          <div className="mt-12 p-6 rounded-3xl flex items-center gap-5"
            style={{ background: "var(--primary)" }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-heading font-bold shrink-0"
              style={{ background: "var(--dark-green)", color: "white" }}>
              {news.author.charAt(0)}
            </div>
            <div>
              <p className="font-heading font-semibold" style={{ color: "var(--text)" }}>{news.author}</p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{news.authorRole}</p>
              <p className="text-xs mt-1" style={{ color: "var(--dark-green)" }}>HMPS PAI INISNU Temanggung</p>
            </div>
          </div>
        </article>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 pb-16">
            <h2 className="text-2xl font-heading font-bold mb-8" style={{ color: "var(--text)" }}>
              Berita Terkait
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item, i) => (
                <NewsCard key={item.id} news={item} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
