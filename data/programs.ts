export interface Program {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  division: string;
  category: "rutin" | "tahunan" | "insidental";
  schedule: string;
  location: string;
  image: string;
  color: string;
  icon: string;
  tags: string[];
  featured: boolean;
}

export const programs: Program[] = [
  {
    id: "1",
    slug: "kajian-rutin",
    title: "Kajian Rutin Mingguan",
    shortTitle: "Kajian Rutin",
    description: "Kajian ilmu keislaman yang dilaksanakan setiap pekan untuk menambah wawasan dan keimanan.",
    longDescription: "Kajian Rutin Mingguan adalah program unggulan HMPS PAI INISNU yang dilaksanakan setiap Rabu malam. Program ini menghadirkan berbagai tema kajian mulai dari tafsir Al-Quran, hadits, fiqh, akidah, hingga isu-isu kontemporer dalam Islam. Setiap pertemuan dibimbing oleh dosen atau ustadz yang kompeten di bidangnya.",
    division: "Akademik & Keilmuan",
    category: "rutin",
    schedule: "Setiap Rabu, 19.30 - 21.00 WIB",
    location: "Masjid Kampus INISNU",
    image: "/images/programs/kajian.jpg",
    color: "#D8F3DC",
    icon: "BookOpen",
    tags: ["kajian", "ilmu", "rutin"],
    featured: true,
  },
  {
    id: "2",
    slug: "bakti-sosial",
    title: "Bakti Sosial Ramadan",
    shortTitle: "Baksos Ramadan",
    description: "Kegiatan berbagi dan kepedulian sosial kepada masyarakat sekitar selama bulan Ramadan.",
    longDescription: "Bakti Sosial Ramadan merupakan program tahunan HMPS PAI yang dilaksanakan pada bulan Ramadan. Kegiatan ini meliputi bagi-bagi takjil, santunan anak yatim, dan kunjungan ke panti asuhan. Program ini bertujuan untuk menumbuhkan jiwa sosial dan kepedulian terhadap sesama di kalangan mahasiswa PAI.",
    division: "Sosial & Pengabdian",
    category: "tahunan",
    schedule: "Setiap Ramadan",
    location: "Temanggung dan Sekitarnya",
    image: "/images/programs/baksos.jpg",
    color: "#FFD166",
    icon: "Heart",
    tags: ["sosial", "ramadan", "berbagi"],
    featured: true,
  },
  {
    id: "3",
    slug: "seminar-pendidikan",
    title: "Seminar Pendidikan Islam",
    shortTitle: "Seminar PAI",
    description: "Seminar tahunan membahas isu-isu terkini dalam dunia pendidikan agama Islam di Indonesia.",
    longDescription: "Seminar Pendidikan Islam adalah program tahunan yang menghadirkan para pakar dan praktisi pendidikan Islam dari berbagai institusi. Tema yang diangkat selalu relevan dengan dinamika pendidikan Islam kontemporer, seperti kurikulum merdeka belajar, digitalisasi pendidikan, dan penguatan karakter Islami di era modern.",
    division: "Akademik & Keilmuan",
    category: "tahunan",
    schedule: "Oktober - November",
    location: "Aula Kampus INISNU",
    image: "/images/programs/seminar.jpg",
    color: "#95D5B2",
    icon: "Users",
    tags: ["seminar", "pendidikan", "islam"],
    featured: true,
  },
  {
    id: "4",
    slug: "peringatan-hari-besar",
    title: "Peringatan Hari Besar Islam",
    shortTitle: "PHBI",
    description: "Peringatan hari-hari besar Islam dengan berbagai kegiatan edukatif dan inspiratif.",
    longDescription: "Program PHBI (Peringatan Hari Besar Islam) mencakup perayaan Maulid Nabi, Isra Mi'raj, Nuzulul Quran, dan hari besar Islam lainnya. Setiap peringatan dikemas dengan cara yang menarik dan edukatif, meliputi lomba-lomba Islami, pentas seni bernuansa Islami, dan ceramah inspiratif.",
    division: "Akademik & Keilmuan",
    category: "rutin",
    schedule: "Mengikuti Kalender Hijriyah",
    location: "Kampus INISNU Temanggung",
    image: "/images/programs/phbi.jpg",
    color: "#D8F3DC",
    icon: "Star",
    tags: ["phbi", "islami", "peringatan"],
    featured: false,
  },
  {
    id: "5",
    slug: "musyawarah-anggota",
    title: "Musyawarah Anggota",
    shortTitle: "MUSWA",
    description: "Forum tertinggi pengambilan keputusan dan evaluasi program kerja HMPS PAI.",
    longDescription: "Musyawarah Anggota (MUSWA) adalah forum tertinggi dalam HMPS PAI yang diselenggarakan setahun sekali. Dalam MUSWA, seluruh anggota aktif berkumpul untuk mengevaluasi program kerja yang telah berjalan, memilih pengurus baru, dan merumuskan arah kebijakan organisasi ke depan.",
    division: "Pengurus Inti",
    category: "tahunan",
    schedule: "Akhir Periode Kepengurusan",
    location: "Aula Kampus INISNU",
    image: "/images/programs/muswa.jpg",
    color: "#40916C",
    icon: "Users",
    tags: ["muswa", "rapat", "organisasi"],
    featured: false,
  },
  {
    id: "6",
    slug: "lomba-islami",
    title: "Festival & Lomba Islami",
    shortTitle: "Festival Islami",
    description: "Festival dan perlombaan berbasis keislaman untuk mengembangkan bakat mahasiswa.",
    longDescription: "Festival dan Lomba Islami adalah event tahunan yang menampung berbagai perlombaan seperti MTQ (Musabaqah Tilawatil Quran), lomba kaligrafi, debat PAI, ceramah singkat, dan seni Islami lainnya. Event ini terbuka untuk seluruh mahasiswa INISNU dan perguruan tinggi sekitar Temanggung.",
    division: "Minat & Bakat",
    category: "tahunan",
    schedule: "April - Mei",
    location: "Kampus INISNU Temanggung",
    image: "/images/programs/festival.jpg",
    color: "#FFD166",
    icon: "Trophy",
    tags: ["lomba", "festival", "bakat"],
    featured: true,
  },
];
