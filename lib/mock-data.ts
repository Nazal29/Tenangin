export const contentCategories = [
  "Semua",
  "Overthinking",
  "Burnout",
  "Percaya Diri",
  "Relasi",
  "Produktivitas",
  "Tidur",
] as const;

export type ContentCategory = (typeof contentCategories)[number];

export type ArticleItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<ContentCategory, "Semua">;
  readMinutes: number;
  cover: string;
  content: string[];
};

export type VideoItem = {
  slug: string;
  title: string;
  description: string;
  category: Exclude<ContentCategory, "Semua">;
  duration: string;
  youtubeId: string;
  cover: string;
};

export type QuestItem = {
  id: number;
  title: string;
  xp: number;
  checked?: boolean;
};

export type CommunityItem = {
  id: string;
  title: string;
  body: string;
  category: Exclude<ContentCategory, "Semua">;
  support: number;
  mood: string;
  author: string;
  tags: string[];
};

export const articleSeed: ArticleItem[] = [
  {
    slug: "atasi-overthinking-malam-hari",
    title: "Atasi Overthinking di Malam Hari",
    excerpt: "Tiga ritual simpel sebelum tidur biar otakmu nggak muter terus.",
    category: "Overthinking",
    readMinutes: 5,
    cover: "from-emerald-200 to-lime-100",
    content: [
      "Overthinking sering muncul pas lampu kamar udah mati. Kamu bisa mulai dengan ritual 3 menit: tulis apa yang bikin kepikiran, pilih mana yang bisa kamu kontrol, lalu sisanya parkir dulu untuk besok pagi.",
      "Teknik napas 4-4-6 juga bantu menurunkan ketegangan tubuh. Tarik napas 4 detik, tahan 4 detik, buang pelan 6 detik, ulang 5 kali.",
      "Kalau pola ini terus ganggu tidur dan aktivitas, pertimbangkan cari dukungan profesional. Kamu nggak harus ngelewatin ini sendirian.",
    ],
  },
  {
    slug: "deteksi-burnout-anak-kampus",
    title: "Deteksi Burnout Buat Anak Kampus",
    excerpt: "Capeknya bukan fisik doang? Mungkin kamu butuh reset ritme, bukan nambah pressure.",
    category: "Burnout",
    readMinutes: 6,
    cover: "from-amber-200 to-orange-100",
    content: [
      "Burnout biasanya muncul lewat sinyal kecil: bangun tidur tetap lelah, tugas terasa berat banget, dan motivasi drop cukup lama.",
      "Coba pakai pola kerja fokus 25 menit + break 5 menit. Batasin to-do harian jadi tiga prioritas utama aja.",
      "Istirahat bukan tanda kalah. Ini strategi supaya kamu tetap sustain dalam jangka panjang.",
    ],
  },
  {
    slug: "percaya-diri-bukan-sok-kuat",
    title: "Percaya Diri Itu Bukan Sok Kuat",
    excerpt: "Self-esteem bisa naik lewat bukti kecil yang konsisten.",
    category: "Percaya Diri",
    readMinutes: 4,
    cover: "from-green-200 to-emerald-100",
    content: [
      "Percaya diri bukan soal paling rame di kelas. Ini soal bisa ngeliat nilai diri tanpa nunggu validasi terus-terusan.",
      "Mulai dari mini-win harian: berani nanya di kelas, beresin satu tugas kecil, atau menjaga batasanmu di relasi.",
      "Saat gagal, coba ganti narasi: aku lagi belajar, bukan aku gagal total.",
    ],
  },
  {
    slug: "komunikasi-relasi-sehat",
    title: "Komunikasi di Relasi Sehat",
    excerpt: "Belajar ngomong jujur tanpa nyerang. Biar didengar tanpa drama berlebihan.",
    category: "Relasi",
    readMinutes: 5,
    cover: "from-teal-200 to-cyan-100",
    content: [
      "Relasi sehat itu ada rasa aman untuk beda pendapat. Kuncinya: jujur, jelas, dan tetap hormat.",
      "Pakai kalimat 'aku merasa...' daripada langsung menuduh. Ini bikin lawan bicara lebih terbuka.",
      "Kalau kamu merasa nggak aman secara emosional terus-menerus, ambil jarak dan cari support system.",
    ],
  },
  {
    slug: "fokus-kuliah-tanpa-overload",
    title: "Fokus Kuliah Tanpa Overload",
    excerpt: "Anti numpuk tugas dengan metode planning 2-lapis yang realistis.",
    category: "Produktivitas",
    readMinutes: 5,
    cover: "from-lime-200 to-yellow-100",
    content: [
      "Bagi tugas jadi dua lapis: prioritas utama dan bonus kalau sempat. Ini bikin kamu nggak gampang panik.",
      "Waktu fokus sebaiknya tanpa notif. Simpan HP jauh 25 menit lalu cek saat break.",
      "Lebih baik konsisten 60 persen tiap hari daripada ngebut 100 persen tapi tumbang.",
    ],
  },
  {
    slug: "tidur-nyenyak-buat-otak-rame",
    title: "Tidur Nyenyak Buat Otak yang Rame",
    excerpt: "Bikin rutinitas malam yang bikin tubuh tahu: waktunya istirahat.",
    category: "Tidur",
    readMinutes: 4,
    cover: "from-amber-100 to-emerald-100",
    content: [
      "Satu jam sebelum tidur, kurangi cahaya layar dan pilih aktivitas yang tenang seperti baca ringan atau stretching lembut.",
      "Hindari kopi di malam hari dan atur jam tidur yang konsisten, bahkan saat weekend.",
      "Kalau pikiran masih rame, tulis tiga hal: apa yang dipikirin, apa langkah kecil besok, dan apa yang boleh dilepas malam ini.",
    ],
  },
];

export const videoSeed: VideoItem[] = [
  {
    slug: "napas-2-menit-saat-cemas",
    title: "Napas 2 Menit Saat Cemas",
    description: "Guided breathing cepat buat nurunin tegang dalam 120 detik.",
    category: "Overthinking",
    duration: "2 min",
    youtubeId: "SEfs5TJZ6Nk",
    cover: "from-emerald-200 to-teal-100",
  },
  {
    slug: "reset-burnout-10-menit",
    title: "Reset Burnout 10 Menit",
    description: "Paket ringkas buat recharge saat energi drop.",
    category: "Burnout",
    duration: "10 min",
    youtubeId: "4BOTvaRaDjI",
    cover: "from-amber-200 to-yellow-100",
  },
  {
    slug: "boost-self-esteem-harian",
    title: "Boost Self-Esteem Harian",
    description: "Latihan afirmasi realistis yang nggak cringe.",
    category: "Percaya Diri",
    duration: "7 min",
    youtubeId: "w-HYZv6HzAs",
    cover: "from-lime-200 to-green-100",
  },
  {
    slug: "ngobrol-asertif-dengan-tenang",
    title: "Ngobrol Asertif Dengan Tenang",
    description: "Cara ngomong kebutuhanmu tanpa nyalahin orang lain.",
    category: "Relasi",
    duration: "8 min",
    youtubeId: "9-zQxEV7cA0",
    cover: "from-cyan-200 to-teal-100",
  },
  {
    slug: "deep-focus-study-sprint",
    title: "Deep Focus Study Sprint",
    description: "Metode fokus 25 menit untuk tugas kuliah yang numpuk.",
    category: "Produktivitas",
    duration: "25 min",
    youtubeId: "4NhKWZpkw1Q",
    cover: "from-green-200 to-lime-100",
  },
  {
    slug: "night-routine-anti-overwhelm",
    title: "Night Routine Anti Overwhelm",
    description: "Rutinitas malam sederhana biar tidur lebih rapi.",
    category: "Tidur",
    duration: "6 min",
    youtubeId: "ZToicYcHIOU",
    cover: "from-amber-100 to-orange-100",
  },
];

export const questSeed: QuestItem[] = [
  { id: 1, title: "Jurnal 3 menit", xp: 20, checked: true },
  { id: 2, title: "Tarik napas 2 menit", xp: 10, checked: true },
  { id: 3, title: "Minum air 6 gelas", xp: 15 },
  { id: 4, title: "No doomscroll 30 menit", xp: 12 },
  { id: 5, title: "Stretching 5 menit", xp: 10 },
  { id: 6, title: "Tidur sebelum 23:30", xp: 25 },
];

export const communitySeed: CommunityItem[] = [
  {
    id: "kom-1",
    title: "Kerasa banget nggak didengerin akhir-akhir ini",
    body: "Lagi capek jelasin ke banyak orang kalau aku cuma butuh ditemenin sebentar. Ada yang pernah ngerasain juga?",
    category: "Overthinking",
    support: 231,
    mood: "😔",
    author: "Anon_Leaf",
    tags: ["butuh didengar", "teman cerita"],
  },
  {
    id: "kom-2",
    title: "Masuk kuliah pagi terus bikin energi habis",
    body: "Aku lagi nyoba atur tidur lebih rapi biar nggak burnout. Ada tips biar tidur lebih cepet?",
    category: "Burnout",
    support: 189,
    mood: "😮‍💨",
    author: "MoonRiser",
    tags: ["sleep better", "campus life"],
  },
  {
    id: "kom-3",
    title: "Mau belajar bilang no tanpa rasa bersalah",
    body: "Kadang takut dibilang egois kalau nolak. Gimana cara nolak yang tetap sopan?",
    category: "Relasi",
    support: 144,
    mood: "🙂",
    author: "Anon_Orbit",
    tags: ["boundaries", "assertive"],
  },
  {
    id: "kom-4",
    title: "Hari ini berhasil beresin 1 tugas besar",
    body: "Kecil sih, tapi aku bangga karena minggu lalu nggak bisa mulai sama sekali.",
    category: "Produktivitas",
    support: 172,
    mood: "😄",
    author: "MindGrow",
    tags: ["small wins", "progress"],
  },
  {
    id: "kom-5",
    title: "Kepikiran masa depan bikin susah fokus",
    body: "Kalau lagi cemas soal masa depan, biasanya kalian ngapain dulu buat nenangin diri?",
    category: "Overthinking",
    support: 207,
    mood: "😵",
    author: "AnonRoot",
    tags: ["anxious", "grounding"],
  },
  {
    id: "kom-6",
    title: "Akhirnya berani presentasi walau tangan gemeter",
    body: "Nggak sempurna tapi aku tetap lanjut. Mau rayain progress kecil ini.",
    category: "Percaya Diri",
    support: 260,
    mood: "🥹",
    author: "SunGrad",
    tags: ["self-esteem", "achievement"],
  },
];

export function findArticleBySlug(slug: string) {
  return articleSeed.find((article) => article.slug === slug);
}

export function findVideoBySlug(slug: string) {
  return videoSeed.find((video) => video.slug === slug);
}

export function findCommunityById(id: string) {
  return communitySeed.find((item) => item.id === id);
}
