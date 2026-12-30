export type ProjectCategory =
  | "Fullstack Development"
  | "Frontend Development"
  | "Backend Development"
  | "Mobile Application"
  | "Other Projects";

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  overview: string;
  problem: string;
  objectives: string[];
  features: string[];
  architecture: string;
  challenges: string;
  solutions: string;
}

export const projects: Project[] = [
  {
    slug: "smart-finance-management",
    title: "Smart Finance Management",
    shortDescription:
      "Aplikasi pengelolaan keuangan pribadi dengan pencatatan transaksi, multi-sumber dana, anggaran, savings goals, dan QRIS scanner.",
    category: "Fullstack Development",
    status: "In Progress",
    featured: true,
    techStack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
    githubUrl: "https://github.com/yourusername/smart-finance",
    overview:
      "Smart Finance Management dirancang untuk membantu pengguna melacak arus kas harian dari berbagai sumber dana dalam satu dashboard yang bersih dan cepat.",
    problem:
      "Banyak pengguna kesulitan memantau saldo yang tersebar di beberapa dompet digital, rekening bank, dan uang tunai secara bersamaan.",
    objectives: [
      "Menyatukan pencatatan pemasukan dan pengeluaran dari banyak sumber dana.",
      "Membantu pengguna menetapkan batas anggaran bulanan.",
      "Menyediakan pelacakan target tabungan (savings goals).",
    ],
    features: [
      "Manajemen transaksi (pemasukan & pengeluaran)",
      "Multi-sumber dana",
      "Anggaran & savings goals",
      "Integrasi QRIS scanner (dalam pengembangan)",
    ],
    architecture:
      "Arsitektur client-server dengan REST API menggunakan Express.js dan database relasional MySQL untuk menjaga konsistensi data transaksi.",
    challenges:
      "Memastikan kalkulasi saldo tetap akurat saat transaksi diubah atau dihapus antar sumber dana.",
    solutions:
      "Menerapkan validasi input yang ketat dan menggunakan transaksi database untuk pembaruan saldo.",
  },
  {
    slug: "flashcard-maker",
    title: "Flashcard Maker",
    shortDescription:
      "Aplikasi pembelajaran interaktif untuk membuat, mengelola, dan melatih hafalan menggunakan kartu flashcard.",
    category: "Frontend Development",
    status: "Completed",
    featured: true,
    techStack: ["React", "JavaScript", "Tailwind CSS"],
    githubUrl: "https://github.com/yourusername/flashcard-maker",
    overview:
      "Flashcard Maker memudahkan pelajar dan mahasiswa untuk menyusun dek materi sendiri serta menguji pemahaman secara cepat.",
    problem:
      "Mencatat materi di kertas atau dokumen panjang seringkali kurang efektif untuk sesi latihan hafalan singkat.",
    objectives: [
      "Menyediakan antarmuka pembuatan flashcard yang simpel.",
      "Mendukung interaksi flip-card yang responsif.",
    ],
    features: [
      "Tambah, edit, dan hapus kartu flashcard",
      "Pengelompokan berdasarkan dek/topik",
      "Mode belajar interaktif",
    ],
    architecture:
      "Single Page Application (SPA) berbasis React dengan komponen modular dan penyimpanan state yang terstruktur.",
    challenges:
      "Menjaga transisi flip-card tetap halus di perangkat mobile.",
    solutions:
      "Menggunakan CSS transform 3D dengan hardware acceleration.",
  },
  {
    slug: "project-management-system",
    title: "Project Management System",
    shortDescription:
      "Sistem pengelolaan proyek untuk memantau daftar task, pembagian pekerjaan, dan progres tim.",
    category: "Fullstack Development",
    status: "Planned",
    featured: false,
    techStack: ["React", "Node.js", "Express.js", "MySQL"],
    githubUrl: "https://github.com/yourusername/project-management",
    overview:
      "Aplikasi untuk membantu tim kecil atau individu mengelola tahapan proyek dari perencanaan hingga selesai.",
    problem:
      "Pelacakan tugas lewat chat sering membuat progres pekerjaan sulit dipantau dan rawan terlewat.",
    objectives: [
      "Memvisualisasikan status setiap task secara jelas.",
      "Memudahkan pemantauan deadline dan prioritas.",
    ],
    features: [
      "Manajemen proyek & task",
      "Status progres pekerjaan",
      "Filter prioritas & deadline",
    ],
    architecture:
      "Akan dibangun menggunakan frontend React dan backend REST API Express.js dengan MySQL.",
    challenges: "Merancang struktur relasi database yang fleksibel untuk task dan sub-task.",
    solutions: "Membuat skema relasi yang ter-normalisasi sebelum tahap implementasi.",
  },
];