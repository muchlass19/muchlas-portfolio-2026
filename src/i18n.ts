import { computed, ref } from 'vue'
import type { Locale } from '@/data/profile'

const STORAGE_KEY = 'muchlas-portfolio:locale'

function detectLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'id' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'id'
}

const locale = ref<Locale>(detectLocale())

const messages = {
  id: {
    nav: {
      home: 'Beranda',
      label: 'Navigasi utama',
      about: 'Tentang',
      work: 'Proyek',
      skills: 'Skill',
      contact: 'Kontak',
      cta: 'Ajak kerja sama',
      menu: 'Buka menu',
      close: 'Tutup menu',
    },
    hero: {
      hello: 'Halo, saya',
      role: 'Fullstack Web Developer',
      intro:
        'Saya merancang dan membangun aplikasi web dari nol — antarmuka yang cepat dan rapi, API yang aman, serta database yang siap tumbuh. Fokus di ekosistem Node.js, dengan perhatian besar pada detail dan pengalaman pengguna.',
      ctaWork: 'Lihat proyek',
      ctaContact: 'Hubungi saya',
      available: 'Terbuka untuk peluang kerja & freelance',
      scroll: 'Gulir untuk lihat',
      codeFile: 'developer.ts',
      chips: 'Sedang dipakai',
    },
    marquee: {
      label: 'Teknologi yang saya pakai sehari-hari',
    },
    about: {
      eyebrow: 'Tentang',
      title: 'Developer yang peduli pada hasil akhir, bukan cuma "jalan".',
      p1: 'Perjalanan saya di dunia web dimulai dari rasa penasaran: bagaimana sebuah tombol bisa memicu alur yang panjang di belakang layar. Sekarang saya menikmati seluruh prosesnya — dari merancang skema database, menulis API, sampai merapikan animasi di frontend.',
      p2: 'Saya suka masalah yang berantakan: fitur yang belum jelas, data yang tidak konsisten, atau UI yang terasa berat. Tugas saya menerjemahkannya jadi sistem yang sederhana, terukur, dan enak dipakai.',
      p3: 'Di luar coding, saya biasanya mengulik tools baru, merapikan project pribadi, atau belajar hal yang tidak ada hubungannya dengan komputer.',
      nowLabel: 'Saat ini',
      now: [
        'Membangun project fullstack dengan Vue 3 dan Node.js',
        'Mendalami TypeScript, testing, dan arsitektur aplikasi',
        'Terbuka untuk posisi fullstack maupun proyek freelance',
      ],
    },
    capabilities: {
      eyebrow: 'Yang saya kerjakan',
      title: 'Dari database sampai detail terakhir.',
      desc: 'Satu orang untuk seluruh alur produk — jadi tidak ada lagi saling tunjuk saat ada bug di antara frontend dan backend.',
    },
    skills: {
      eyebrow: 'Keahlian',
      title: 'Tools yang saya gunakan untuk mengirim produk.',
      desc: 'Bukan daftar panjang tanpa konteks — ini stack yang benar-benar saya pakai untuk membangun dan merawat aplikasi.',
    },
    projects: {
      eyebrow: 'Proyek pilihan',
      title: 'Beberapa hal yang sudah saya bangun.',
      desc: 'Dari aplikasi pesan-antar sampai sistem presensi sekolah. Klik detail untuk melihat apa yang saya kerjakan di dalamnya.',
      detail: 'Lihat detail',
      close: 'Tutup detail',
      stack: 'Stack',
      more: 'Lihat proyek lain di GitHub',
      moreDesc: 'Masih ada eksperimen, latihan, dan potongan kode lain di sana.',
      visit: 'Kunjungi',
    },
    contact: {
      eyebrow: 'Kontak',
      title: 'Punya proyek atau posisi yang cocok?',
      desc: 'Saya terbuka untuk peluang full-time, freelance, maupun kolaborasi. Ceritakan sedikit tentang kebutuhanmu — saya biasanya membalas dalam 1×24 jam.',
      emailLabel: 'Email',
      copy: 'Salin email',
      copied: 'Email tersalin',
      callLabel: 'Langsung email',
      formName: 'Nama',
      formNamePh: 'Nama kamu',
      formEmail: 'Email',
      formEmailPh: 'nama@email.com',
      formMessage: 'Pesan',
      formMessagePh: 'Ceritakan proyek atau posisi yang kamu tawarkan…',
      send: 'Kirim pesan',
      formNote: 'Form ini membuka aplikasi email kamu dengan pesan yang sudah terisi.',
      errors: {
        name: 'Nama minimal 2 karakter.',
        email: 'Masukkan email yang valid.',
        message: 'Pesan minimal 10 karakter.',
      },
      success: 'Aplikasi email kamu seharusnya terbuka. Kalau tidak, salin emailnya saja.',
    },
    footer: {
      tagline: 'Merancang dan membangun web, dari database sampai detail piksel.',
      built: 'Dibuat dengan Vue, TypeScript, dan Tailwind CSS.',
      rights: 'Hak cipta dilindungi.',
      localTime: 'Waktu lokal',
      top: 'Kembali ke atas',
    },
  },
  en: {
    nav: {
      home: 'Home',
      label: 'Main navigation',
      about: 'About',
      work: 'Work',
      skills: 'Skills',
      contact: 'Contact',
      cta: 'Let’s talk',
      menu: 'Open menu',
      close: 'Close menu',
    },
    hero: {
      hello: 'Hi, I’m',
      role: 'Fullstack Web Developer',
      intro:
        'I design and build web applications end to end — fast, polished interfaces, secure APIs, and databases that are ready to grow. I work mostly in the Vue and Node.js ecosystem, with a strong eye for detail and user experience.',
      ctaWork: 'View projects',
      ctaContact: 'Get in touch',
      available: 'Open to full-time roles & freelance work',
      scroll: 'Scroll to explore',
      codeFile: 'developer.ts',
      chips: 'Currently using',
    },
    marquee: {
      label: 'Technologies I use every day',
    },
    about: {
      eyebrow: 'About',
      title: 'A developer who cares about the result, not just “it works”.',
      p1: 'My journey into the web started with curiosity: how a single button could trigger a long chain of events behind the screen. Today I enjoy the whole process — designing the database schema, writing the API, and fine-tuning the frontend animation.',
      p2: 'I like messy problems: vague features, inconsistent data, or a UI that feels heavy. My job is turning them into systems that are simple, measurable, and pleasant to use.',
      p3: 'Outside of coding, I’m usually exploring new tools, tidying up side projects, or learning something completely unrelated to computers.',
      nowLabel: 'Right now',
      now: [
        'Building fullstack projects with Vue 3 and Node.js',
        'Going deeper into TypeScript, testing, and app architecture',
        'Open to fullstack roles and freelance projects',
      ],
    },
    capabilities: {
      eyebrow: 'What I do',
      title: 'From the database to the last detail.',
      desc: 'One person for the entire product flow — so nobody has to point fingers when a bug lands between the frontend and backend.',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'The tools I use to ship products.',
      desc: 'Not a long list without context — this is the stack I actually use to build and maintain applications.',
    },
    projects: {
      eyebrow: 'Selected work',
      title: 'A few things I’ve built.',
      desc: 'From a food ordering app to a school attendance system. Open the details to see what I worked on inside.',
      detail: 'View details',
      close: 'Hide details',
      stack: 'Stack',
      more: 'More projects on GitHub',
      moreDesc: 'Experiments, practice builds, and other snippets live over there.',
      visit: 'Visit',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Got a project or a role that fits?',
      desc: 'I’m open to full-time roles, freelance work, and collaborations. Tell me a bit about what you need — I usually reply within 24 hours.',
      emailLabel: 'Email',
      copy: 'Copy email',
      copied: 'Email copied',
      callLabel: 'Email me directly',
      formName: 'Name',
      formNamePh: 'Your name',
      formEmail: 'Email',
      formEmailPh: 'you@email.com',
      formMessage: 'Message',
      formMessagePh: 'Tell me about the project or role…',
      send: 'Send message',
      formNote: 'This form opens your email app with the message pre-filled.',
      errors: {
        name: 'Name must be at least 2 characters.',
        email: 'Enter a valid email address.',
        message: 'Message must be at least 10 characters.',
      },
      success: 'Your email app should be open. If not, just copy the address instead.',
    },
    footer: {
      tagline: 'Designing and building the web, from database to the last pixel.',
      built: 'Built with Vue, TypeScript, and Tailwind CSS.',
      rights: 'All rights reserved.',
      localTime: 'Local time',
      top: 'Back to top',
    },
  },
} as const

export type MessageKey = string

function lookup(path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in acc) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, messages[locale.value])
}

export function useI18n() {
  function t(path: MessageKey): string {
    const value = lookup(path)
    return typeof value === 'string' ? value : path
  }

  function ta(path: MessageKey): string[] {
    const value = lookup(path)
    return Array.isArray(value) ? (value as string[]) : []
  }

  function setLocale(next: Locale) {
    locale.value = next
    localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.lang = next
  }

  function toggleLocale() {
    setLocale(locale.value === 'id' ? 'en' : 'id')
  }

  /** Pilih nilai dari objek bilingual berdasarkan locale aktif. */
  function pick(value: Record<Locale, string>): string {
    return value[locale.value]
  }

  const isId = computed(() => locale.value === 'id')

  return { locale, t, ta, setLocale, toggleLocale, pick, isId }
}

document.documentElement.lang = locale.value
