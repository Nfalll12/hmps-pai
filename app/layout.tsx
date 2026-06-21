import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "HMPS PAI INISNU Temanggung",
    template: "%s | HMPS PAI INISNU",
  },
  description:
    "Himpunan Mahasiswa Program Studi Pendidikan Agama Islam INISNU Temanggung — wadah tumbuh, belajar, dan berkhidmat bersama.",
  keywords: ["HMPS PAI", "INISNU", "Temanggung", "Pendidikan Agama Islam", "mahasiswa"],
  authors: [{ name: "HMPS PAI INISNU Temanggung" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://hmps-pai-inisnu.vercel.app",
    siteName: "HMPS PAI INISNU Temanggung",
    title: "HMPS PAI INISNU Temanggung",
    description:
      "Himpunan Mahasiswa Program Studi Pendidikan Agama Islam INISNU Temanggung",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
