export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  category: string;
  publishedAt: string;
  image: string;
  tags: string[];
  readTime: number;
  featured: boolean;
}

export const newsCategories = ["Semua", "Kegiatan", "Prestasi", "Akademik", "Organisasi"];

export const newsItems: NewsItem[] = [
  {
    id: "1",
    slug: "hmps-pai-raih-juara-kaligrafi-nasional",
    title: "HMPS PAI INISNU Raih Juara 1 Lomba Kaligrafi Nasional",
    excerpt: "Mahasiswa PAI INISNU Temanggung berhasil meraih prestasi membanggakan di ajang Lomba Kaligrafi Nasional 2024.",
    content: `
# HMPS PAI INISNU Raih Juara 1 Lomba Kaligrafi Nasional

Alhamdulillah, kabar membanggakan datang dari kampus INISNU Temanggung. Salah satu anggota aktif HMPS PAI, Indah Permatasari Wulandari, berhasil meraih **Juara 1 Lomba Kaligrafi Nasional** yang diselenggarakan oleh Kementerian Agama RI pada bulan April 2024.

## Perjalanan Menuju Juara

Indah, mahasiswi PAI semester 4, mengikuti lomba ini setelah melalui seleksi ketat di tingkat provinsi. Dengan dukungan penuh dari HMPS PAI dan bimbingan dosen, ia berhasil menampilkan karya kaligrafi terbaiknya di hadapan juri nasional.

> "Saya tidak menyangka bisa meraih juara pertama. Ini adalah buah dari latihan keras selama berbulan-bulan dan doa dari seluruh keluarga besar HMPS PAI," ujar Indah dengan haru.

## Dukungan Organisasi

Ketua HMPS PAI, Ahmad Fauzan Hidayat, menyatakan rasa bangga dan syukur atas prestasi yang diraih. "Pencapaian Indah adalah bukti bahwa HMPS PAI tidak hanya fokus pada kegiatan akademik, tetapi juga mendukung pengembangan bakat anggotanya," katanya.

## Semangat untuk Angkatan Berikutnya

Prestasi ini diharapkan menjadi motivasi bagi seluruh anggota HMPS PAI untuk terus mengembangkan diri dan mengharumkan nama kampus INISNU Temanggung di kancah nasional.
    `,
    author: "Ilham Barokah Putra",
    authorRole: "Kadiv Media & Informasi",
    category: "Prestasi",
    publishedAt: "2024-04-20",
    image: "/images/news/kaligrafi.jpg",
    tags: ["prestasi", "kaligrafi", "nasional", "lomba"],
    readTime: 3,
    featured: true,
  },
  {
    id: "2",
    slug: "seminar-pendidikan-islam-digital",
    title: "Seminar Nasional: Pendidikan Islam di Era Digital",
    excerpt: "HMPS PAI sukses menggelar seminar nasional yang menghadirkan pakar pendidikan Islam dari berbagai universitas terkemuka.",
    content: `
# Seminar Nasional: Pendidikan Islam di Era Digital

HMPS PAI INISNU Temanggung kembali menunjukkan kiprahnya di dunia akademik dengan sukses menggelar **Seminar Nasional Pendidikan Islam di Era Digital** pada tanggal 20 Oktober 2023.

## Narasumber Berkompeten

Acara ini menghadirkan tiga narasumber terkemuka:
- **Prof. Dr. H. Ahmad Tafsir** – Guru Besar UIN Sunan Gunung Djati Bandung
- **Dr. Hj. Nurul Huda, M.Pd.I** – Praktisi Pendidikan Islam Digital
- **Ust. Muhammad Nadzif, Lc** – Direktur Lembaga Pendidikan Islam Modern

## Tema yang Relevan

Dalam era digitalisasi yang semakin pesat, pendidikan Islam dituntut untuk beradaptasi tanpa kehilangan esensinya. Seminar ini membahas bagaimana teknologi dapat menjadi sarana yang efektif dalam penyebaran nilai-nilai Islam.

## Antusiasme Peserta

Sebanyak 250 peserta dari berbagai perguruan tinggi di Jawa Tengah hadir memadati aula kampus INISNU. Sesi tanya jawab berlangsung sangat dinamis dengan peserta yang penuh antusias.
    `,
    author: "Zahra Maulida Hasanah",
    authorRole: "Staf Akademik",
    category: "Kegiatan",
    publishedAt: "2023-10-25",
    image: "/images/news/seminar.jpg",
    tags: ["seminar", "digital", "pendidikan", "nasional"],
    readTime: 4,
    featured: true,
  },
  {
    id: "3",
    slug: "bakti-sosial-ramadan-2024",
    title: "Bakti Sosial Ramadan 2024: Berbagi Kebahagiaan",
    excerpt: "HMPS PAI menggelar bakti sosial Ramadan dengan membagikan ratusan paket sembako dan takjil kepada masyarakat yang membutuhkan.",
    content: `
# Bakti Sosial Ramadan 2024: Berbagi Kebahagiaan

Dalam semangat Ramadan 1445 H, HMPS PAI INISNU Temanggung kembali menggelar program **Bakti Sosial Ramadan** yang telah menjadi agenda tahunan organisasi.

## Program yang Dijalankan

Tahun ini, bakti sosial dilaksanakan dalam tiga bentuk kegiatan:

1. **Bagi-bagi takjil gratis** di titik-titik strategis Kota Temanggung
2. **Santunan anak yatim** di tiga panti asuhan
3. **Pembagian paket sembako** kepada 100 keluarga prasejahtera

## Dampak yang Dirasakan

Program ini berhasil menyentuh hati masyarakat. Ibu Sari, salah satu penerima manfaat, menyatakan rasa terima kasihnya: "Kami sangat terbantu dengan adanya program ini. Semoga mahasiswa-mahasiswi ini selalu diberkahi Allah."

## Kolaborasi Apik

Keberhasilan program ini tidak lepas dari kolaborasi antara HMPS PAI dengan BEM INISNU, komunitas alumni, dan donatur dari masyarakat umum. Total dana yang terkumpul mencapai Rp 15 juta.
    `,
    author: "Nur Azizah Fitrianti",
    authorRole: "Staf Sosial",
    category: "Kegiatan",
    publishedAt: "2024-03-28",
    image: "/images/news/baksos.jpg",
    tags: ["baksos", "ramadan", "sosial", "berbagi"],
    readTime: 3,
    featured: false,
  },
  {
    id: "4",
    slug: "muswa-hmps-pai-2023",
    title: "MUSWA HMPS PAI 2023: Estafet Kepemimpinan",
    excerpt: "Musyawarah Anggota HMPS PAI 2023 berlangsung demokratis dan menghasilkan kepengurusan baru yang penuh semangat.",
    content: `
# MUSWA HMPS PAI 2023: Estafet Kepemimpinan

Pada tanggal 15 Desember 2023, HMPS PAI INISNU Temanggung menyelenggarakan **Musyawarah Anggota (MUSWA)** sebagai forum tertinggi organisasi untuk menentukan arah kebijakan dan kepemimpinan baru.

## Agenda Utama MUSWA

MUSWA tahun ini memiliki tiga agenda utama:
1. **LPJ (Laporan Pertanggungjawaban)** pengurus periode 2022/2023
2. **Pembahasan dan pengesahan AD/ART** organisasi yang telah direvisi
3. **Pemilihan Ketua Umum** periode 2023/2024

## Terpilihnya Pemimpin Baru

Melalui proses demokrasi yang transparan, **Ahmad Fauzan Hidayat** terpilih sebagai Ketua Umum HMPS PAI periode 2023/2024 dengan perolehan suara 78%.

"Ini adalah amanah yang besar. Saya berkomitmen untuk membawa HMPS PAI menjadi organisasi yang lebih berdampak bagi mahasiswa dan masyarakat," ucap Fauzan dalam pidato perdananya.
    `,
    author: "Muhammad Rizki Ramadhan",
    authorRole: "Sekretaris",
    category: "Organisasi",
    publishedAt: "2023-12-20",
    image: "/images/news/muswa.jpg",
    tags: ["muswa", "organisasi", "kepemimpinan"],
    readTime: 4,
    featured: false,
  },
  {
    id: "5",
    slug: "kajian-quran-hadits-series",
    title: "Kajian Quran & Hadits Series: Antusiasme Luar Biasa",
    excerpt: "Program kajian rutin HMPS PAI terus mendapat respons positif dengan rata-rata 80 peserta setiap pertemuannya.",
    content: `
# Kajian Quran & Hadits Series: Antusiasme Luar Biasa

Program **Kajian Quran & Hadits Series** yang diinisiasi HMPS PAI sejak Januari 2024 mendapat sambutan luar biasa dari mahasiswa INISNU dan masyarakat sekitar kampus.

## Format Kajian yang Inovatif

Berbeda dari kajian konvensional, HMPS PAI menghadirkan format kajian yang lebih interaktif dan modern:
- **Pre-kajian**: Pembagian materi ringkas via WhatsApp dan Instagram
- **Kajian inti**: Penjelasan mendalam oleh ustadz berpengalaman (60 menit)
- **Tanya-jawab**: Sesi diskusi terbuka (30 menit)
- **Dokumentasi**: Live streaming di YouTube dan Instagram

## Respons Positif

Rata-rata 80 peserta hadir setiap pertemuan, bahkan pada pekan ke-5 mencapai 120 peserta saat menghadirkan tema "Fiqh Media Sosial".
    `,
    author: "Farhan Naufal Aziz",
    authorRole: "Kadiv Akademik",
    category: "Akademik",
    publishedAt: "2024-02-18",
    image: "/images/news/kajian.jpg",
    tags: ["kajian", "quran", "hadits", "akademik"],
    readTime: 3,
    featured: true,
  },
];
