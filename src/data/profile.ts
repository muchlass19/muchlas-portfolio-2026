export type Locale = 'id' | 'en'
export type Localized = Record<Locale, string>
export type LocalizedList = Record<Locale, string[]>

export const profile = {
  name: 'Muchlas Syahlanisyiam',
  shortName: 'Muchlas',
  email: 'muchlas148@gmail.com', // TODO: ganti dengan email kamu
  location: 'Depok, Indonesia',
  timezone: 'Asia/Jakarta',
  role: {
    id: 'Fullstack Web Developer',
    en: 'Fullstack Web Developer',
  } as Localized,
  socials: [
    { label: 'Email', href: 'mailto:muchlas148@gmail.com', handle: 'muchlas148@gmail.com' },
  ],
  resumeUrl: '', // TODO: isi link Google Drive / PDF CV kalau sudah ada
}

export const facts: { label: Localized; value: Localized }[] = [
  {
    label: { id: 'Lokasi', en: 'Location' },
    value: { id: 'Depok, ID', en: 'Depok, ID' },
  },
  {
    label: { id: 'Fokus', en: 'Focus' },
    value: { id: 'Fullstack web', en: 'Fullstack web' },
  },
  {
    label: { id: 'Stack inti', en: 'Core stack' },
    value: { id: 'Vue · Node · SQL · React · Laravel', en: 'Vue · Node · SQL · React · Laravel' },
  },
  {
    label: { id: 'Ketersediaan', en: 'Availability' },
    value: { id: 'Open to work', en: 'Open to work' },
  },
]

export const capabilities = [
  {
    icon: 'code',
    title: { id: 'Frontend engineering', en: 'Frontend engineering' },
    desc: {
      id: 'Antarmuka yang cepat, responsif, dan aksesibel dengan JS Framework, TypeScript, dan Tailwind CSS.',
      en: 'Fast, responsive, accessible interfaces built with JS Framework, TypeScript, and Tailwind CSS.',
    },
  },
  {
    icon: 'server',
    title: { id: 'Backend & API', en: 'Backend & API' },
    desc: {
      id: 'REST API yang rapi dan aman: autentikasi, validasi input, dan struktur kode yang mudah dirawat.',
      en: 'Clean, secure REST APIs: authentication, input validation, and a codebase that stays maintainable.',
    },
  },
  {
    icon: 'database',
    title: { id: 'Desain database', en: 'Database design' },
    desc: {
      id: 'Skema relasional yang efisien di MySQL dan PostgreSQL, dari normalisasi sampai optimasi query.',
      en: 'Efficient relational schemas in MySQL and PostgreSQL, from normalization to query tuning.',
    },
  },
  {
    icon: 'rocket',
    title: { id: 'Deploy & maintenance', en: 'Deploy & maintenance' },
    desc: {
      id: 'Rilis otomatis, Docker, VPS, dan monitoring supaya aplikasi tetap hidup dan mudah berkembang.',
      en: 'Automated releases, Docker, VPS, and monitoring so the product keeps running and keeps growing.',
    },
  },
]

export const skillGroups = [
  {
    title: { id: 'Frontend', en: 'Frontend' },
    items: ['Vue 3', 'React', 'Nuxt', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Pinia', 'Vite', 'HTML & CSS'],
  },
  {
    title: { id: 'Backend', en: 'Backend' },
    items: ['Node.js', 'Express', 'REST API', 'PHP', 'Laravel', 'Autentikasi JWT', 'Validasi & Sanitasi'],
  },
  {
    title: { id: 'Database', en: 'Database' },
    items: ['MySQL', 'PostgreSQL', 'Relasi & Normalisasi', 'Query Optimization', 'Migration'],
  },
  {
    title: { id: 'Tools & DevOps', en: 'Tools & DevOps' },
    items: ['Git', 'GitHub Actions', 'Docker', 'Linux VPS', 'Postman', 'Figma', 'Vercel'],
  },
]

export interface Project {
  id: string
  index: string
  year: string
  title: Localized
  role: Localized
  summary: Localized
  highlights: LocalizedList
  stack: string[]
  accent: [string, string]
  link?: string
  repo?: string
}

export const projects: Project[] = [
  {
    id: 'bos-kebab.app',
    index: '01',
    year: '2025',
    title: { id: 'Bos Kebab', en: 'Bos Kebab' },
    role: { id: 'Fullstack developer · Web & Android', en: 'Fullstack developer · Web & Android' },
    summary: {
      id: 'Platform pesan-antar makanan: katalog menu, keranjang, checkout, dan dashboard admin untuk mengelola pesanan. Versi Android dibungkus dengan Capacitor.',
      en: 'A food ordering platform: menu catalog, cart, checkout, and an admin dashboard to manage orders. The Android build is packaged with Capacitor.',
    },
    highlights: {
      id: [
        'Katalog dan keranjang dengan state management Pinia',
        'Alur checkout serta riwayat pesanan yang real-time',
        'Dashboard admin untuk menu, pesanan, dan laporan',
        'Build Android lewat Capacitor dari satu codebase',
      ],
      en: [
        'Catalog and cart powered by Pinia state management',
        'Checkout flow with real-time order history',
        'Admin dashboard for menus, orders, and reports',
        'Android build shipped from one codebase with Capacitor',
      ],
    },
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'Node.js', 'MySQL', 'Capacitor'],
    accent: ['#8b5cf6', '#22d3ee'],
  },
  {
    id: 'presensi-barcode.app',
    index: '02',
    year: '2024',
    title: { id: 'Presensi Barcode', en: 'Barcode Attendance' },
    role: { id: 'Fullstack developer', en: 'Fullstack developer' },
    summary: {
      id: 'Sistem monitoring kehadiran siswa MAN 2 Depok: scan barcode kartu siswa, rekap kehadiran otomatis, dan laporan per kelas.',
      en: 'A student attendance monitoring system for MAN 2 Depok: scan a student card barcode, get automatic attendance recaps and per-class reports.',
    },
    highlights: {
      id: [
        'Scan barcode langsung mencatat status kehadiran',
        'Rekap harian dan bulanan per kelas',
        'Laporan siap ekspor untuk wali kelas',
        'Hak akses berbeda untuk admin, guru, dan petugas',
      ],
      en: [
        'Barcode scans record attendance instantly',
        'Daily and monthly recaps per class',
        'Exportable reports for homeroom teachers',
        'Separate access levels for admins, teachers, and officers',
      ],
    },
    stack: ['PHP', 'MySQL', 'Barcode', 'Tailwind CSS'],
    accent: ['#22d3ee', '#34d399'],
  },
  {
    id: 'spk-ahp.app',
    index: '03',
    year: '2024',
    title: { id: 'SPK AHP', en: 'AHP Decision Support' },
    role: { id: 'Fullstack developer', en: 'Fullstack developer' },
    summary: {
      id: 'Sistem pendukung keputusan berbasis Analytical Hierarchy Process: matriks perbandingan berpasangan, uji konsistensi, dan ranking otomatis.',
      en: 'A decision support system built on the Analytical Hierarchy Process: pairwise comparison matrices, consistency checks, and automatic ranking.',
    },
    highlights: {
      id: [
        'Input kriteria dan bobot yang dinamis',
        'Perhitungan eigenvector dan uji konsistensi (CR)',
        'Ranking alternatif otomatis dan transparan',
        'Hasil perhitungan bisa diekspor',
      ],
      en: [
        'Dynamic criteria and weight input',
        'Eigenvector calculation with consistency ratio (CR)',
        'Automatic, transparent alternative ranking',
        'Exportable calculation results',
      ],
    },
    stack: ['PHP', 'MySQL', 'AHP', 'Chart.js'],
    accent: ['#f472b6', '#8b5cf6'],
  },
  {
    id: 'neodigital.co.id',
    index: '04',
    year: '2024',
    title: { id: 'Neo Digital Agency', en: 'Neo Digital Agency' },
    role: { id: 'Frontend Developer', en: 'Frontend Developer' },
    summary: {
      id: 'Website perusahaan Neodigital: website marketing yang responsif dan berfokus visual untuk menampilkan profil perusahaan, layanan, dan karier, dibangun dengan Astro dan Vue.',
      en: 'Company website for Neodigital: a responsive, visually driven marketing site to showcase the company profile, services, and careers, built with Astro and Vue.',
    },
    highlights: {
      id: [
        'Mengembangkan halaman marketing responsif (termasuk About Us) dengan Astro 5, Vue 3, dan Tailwind CSS',
        'Membangun dan mengintegrasikan komponen UI (Navbar, Footer, section, kartu, dan daftar konten) lintas Astro–Vue',
        'Mengelola aset visual serta layout dekoratif (wave, pola, section ilustratif) agar konsisten di berbagai ukuran layar',
        'Mengatur metadata/SEO dasar, Open Graph, dan integrasi Google Tag Manager di layout utama',
      ],
      en: [
        'Built responsive marketing pages (including About Us) with Astro 5, Vue 3, and Tailwind CSS',
        'Developed and integrated UI components (Navbar, Footer, sections, cards, and content lists) across Astro and Vue',
        'Managed visual assets and decorative layouts (waves, patterns, illustrative sections) for consistency across breakpoints',
        'Set up baseline SEO metadata, Open Graph tags, and Google Tag Manager in the main layout',
      ],
    },
    stack: ['Astro', 'Vue 3', 'Tailwind CSS', 'TypeScript'],
    accent: ['#f97316', '#f43f5e'],
    link: 'https://neodigital.co.id',
  },
  {
    id: 'smartclass-bnpt.app',
    index: '05',
    year: '2025',
    title: { id: 'Smart Class BNPT', en: 'Smart Class BNPT' },
    role: { id: 'Frontend Developer · Desktop App', en: 'Frontend Developer · Desktop App' },
    summary: {
      id: 'Desktop app untuk integrasi kelas pintar seminar/kursus penanggulangan teroris: menampilkan data siswa, absensi, materi per guru, login PIN, akses kelas sesuai jadwal, serta browser tersemat untuk pencarian langsung di aplikasi.',
      en: 'Desktop app integrating a smart classroom for counter-terrorism seminars/courses: student data, attendance, teacher materials, PIN login, schedule-based class access, and an embedded browser for in-app searching.',
    },
    highlights: {
      id: [
        'Menampilkan data siswa, absensi, dan materi pembelajaran per guru',
        'Login menggunakan PIN dan pembukaan kelas mengikuti jadwal yang tersedia',
        'Akses kelas dibatasi jika belum ada jadwal aktif',
        'Menyediakan embedded browser untuk searching langsung di dalam aplikasi',
      ],
      en: [
        'Displays student data, attendance, and teacher-based learning materials',
        'PIN login with class access tied to available schedules',
        'Classes are locked when no active schedule exists',
        'Includes an embedded browser for in-app searching',
      ],
    },
    stack: ['React', 'Ionic'],
    accent: ['#0ea5e9', '#22c55e'],
  },
]

export const marqueeItems = [
  'Vue 3',
  'TypeScript',
  'Node.js',
  'React',
  'PostgreSQL',
  'Tailwind CSS',
  'Pinia',
  'Express',
  'MySQL',
  'Vite',
  'Docker',
  'REST API',
  'Git',
]
