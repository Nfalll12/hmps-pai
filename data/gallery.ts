export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: GalleryCategory;
  date: string;
  tags: string[];
  width: number;
  height: number;
}

export type GalleryCategory = "MUSWA" | "Seminar" | "Kajian" | "PHBI" | "Bakti Sosial";

export const galleryCategories: GalleryCategory[] = [
  "MUSWA",
  "Seminar",
  "Kajian",
  "PHBI",
  "Bakti Sosial",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Musyawarah Anggota 2023",
    description: "Momen bersejarah pemilihan pengurus baru periode 2023/2024",
    image: "/images/gallery/muswa-1.jpg",
    category: "MUSWA",
    date: "2023-12-15",
    tags: ["muswa", "organisasi", "2023"],
    width: 800,
    height: 600,
  },
  {
    id: "2",
    title: "Sidang Pleno MUSWA",
    description: "Suasana sidang pleno yang penuh semangat dan demokratis",
    image: "/images/gallery/muswa-2.jpg",
    category: "MUSWA",
    date: "2023-12-15",
    tags: ["muswa", "sidang", "2023"],
    width: 600,
    height: 800,
  },
  {
    id: "3",
    title: "Seminar Pendidikan Islam 2023",
    description: "Seminar nasional dengan tema pendidikan Islam di era digital",
    image: "/images/gallery/seminar-1.jpg",
    category: "Seminar",
    date: "2023-10-20",
    tags: ["seminar", "pendidikan", "digital"],
    width: 800,
    height: 500,
  },
  {
    id: "4",
    title: "Workshop Metodologi Pembelajaran",
    description: "Peserta antusias mengikuti workshop interaktif",
    image: "/images/gallery/seminar-2.jpg",
    category: "Seminar",
    date: "2023-11-05",
    tags: ["seminar", "workshop", "metodologi"],
    width: 800,
    height: 600,
  },
  {
    id: "5",
    title: "Kajian Tafsir Al-Quran",
    description: "Kajian rutin membahas tafsir surat Al-Baqarah",
    image: "/images/gallery/kajian-1.jpg",
    category: "Kajian",
    date: "2024-01-10",
    tags: ["kajian", "tafsir", "quran"],
    width: 700,
    height: 500,
  },
  {
    id: "6",
    title: "Kajian Hadits Shahih",
    description: "Diskusi mendalam tentang hadits-hadits pilihan",
    image: "/images/gallery/kajian-2.jpg",
    category: "Kajian",
    date: "2024-01-24",
    tags: ["kajian", "hadits", "diskusi"],
    width: 600,
    height: 800,
  },
  {
    id: "7",
    title: "Peringatan Maulid Nabi 2023",
    description: "Perayaan Maulid Nabi yang meriah dan penuh hikmah",
    image: "/images/gallery/phbi-1.jpg",
    category: "PHBI",
    date: "2023-09-28",
    tags: ["maulid", "phbi", "islami"],
    width: 800,
    height: 600,
  },
  {
    id: "8",
    title: "Isra Mi'raj 1445 H",
    description: "Peringatan Isra Mi'raj dengan ceramah inspiratif",
    image: "/images/gallery/phbi-2.jpg",
    category: "PHBI",
    date: "2024-02-08",
    tags: ["isra-miraj", "phbi", "ceramah"],
    width: 800,
    height: 500,
  },
  {
    id: "9",
    title: "Bakti Sosial Ramadan 2023",
    description: "Berbagi takjil dan sembako kepada masyarakat sekitar",
    image: "/images/gallery/baksos-1.jpg",
    category: "Bakti Sosial",
    date: "2023-03-25",
    tags: ["baksos", "ramadan", "berbagi"],
    width: 700,
    height: 600,
  },
  {
    id: "10",
    title: "Santunan Anak Yatim",
    description: "Momen haru pemberian santunan kepada anak-anak yatim",
    image: "/images/gallery/baksos-2.jpg",
    category: "Bakti Sosial",
    date: "2023-04-05",
    tags: ["baksos", "yatim", "sosial"],
    width: 600,
    height: 800,
  },
  {
    id: "11",
    title: "Kajian Fiqh Kontemporer",
    description: "Membahas isu fiqh modern bersama dosen tamu",
    image: "/images/gallery/kajian-3.jpg",
    category: "Kajian",
    date: "2024-02-14",
    tags: ["kajian", "fiqh", "kontemporer"],
    width: 800,
    height: 600,
  },
  {
    id: "12",
    title: "Festival Islami 2024",
    description: "Momen juara lomba kaligrafi tingkat provinsi",
    image: "/images/gallery/phbi-3.jpg",
    category: "PHBI",
    date: "2024-04-15",
    tags: ["festival", "kaligrafi", "juara"],
    width: 700,
    height: 700,
  },
];
