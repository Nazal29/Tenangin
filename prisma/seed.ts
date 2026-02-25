import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const articles = [
  {
    title: "Overthinking Tengah Malam? Coba Teknik 5-4-3-2-1",
    slug: "overthinking-teknik-54321",
    excerpt: "Kepala rame pas mau tidur? Teknik grounding ini bantu balikin fokus ke saat ini.",
    category: "Overthinking",
    readMinutes: 4,
    content:
      "Overthinking itu manusiawi, apalagi pas malam. Teknik 5-4-3-2-1 bisa bantu kamu turun dari mode panik. Sebutkan 5 hal yang kamu lihat, 4 hal yang kamu rasakan, 3 hal yang kamu dengar, 2 hal yang kamu cium, dan 1 hal yang kamu kecap. Latihan ini bukan sulap, tapi bisa bantu sistem saraf kamu lebih tenang. Kalau pikiran berat terus berulang dan ganggu aktivitas harian, pertimbangkan ngobrol ke profesional.",
  },
  {
    title: "Burnout Bukan Malas: Kenali Tanda Awal",
    slug: "burnout-bukan-malas",
    excerpt: "Capek mental berkepanjangan beda dengan mager biasa. Ini cara ngebedainnya.",
    category: "Burnout",
    readMinutes: 5,
    content:
      "Burnout sering muncul sebagai lelah total, sinis, dan ngerasa performa turun. Kalau kamu ngerasa kosong terus, susah fokus, dan tidur nggak bikin pulih, itu sinyal buat slowdown. Coba atur ulang target harian jadi realistis, kasih jeda mikro, dan tetapkan jam offline. Kamu tetap berharga meski lagi nggak produktif maksimal.",
  },
  {
    title: "Naikkin Percaya Diri Tanpa Fake It",
    slug: "percaya-diri-tanpa-fake",
    excerpt: "Self-esteem bisa dilatih dari hal kecil yang konsisten.",
    category: "Percaya Diri",
    readMinutes: 6,
    content:
      "Percaya diri bukan harus jadi paling vokal. Mulai dari bukti kecil ke diri sendiri: beresin task 10 menit, olahraga ringan, atau bilang no ke hal yang bikin kamu kewalahan. Catat 3 hal yang kamu lakukan baik hari ini. Lama-lama otak belajar melihat kapasitasmu dengan lebih adil.",
  },
  {
    title: "Relasi Sehat: Bedain Support vs Kontrol",
    slug: "relasi-sehat-support-vs-kontrol",
    excerpt: "Hubungan sehat bikin tumbuh, bukan bikin takut.",
    category: "Relasi",
    readMinutes: 5,
    content:
      "Support itu ngajak diskusi, kontrol itu maksa. Kalau kamu sering takut ngomong jujur karena khawatir dimarahin atau ditinggal, itu red flag. Komunikasi asertif bisa dilatih: pakai kalimat aku, jelaskan kebutuhan, dan bikin batasan jelas. Relasi sehat butuh dua pihak yang saling menghargai.",
  },
  {
    title: "Produktif Tanpa Ngebut: Metode Sprint 25 Menit",
    slug: "produktif-metode-sprint-25",
    excerpt: "Belajar fokus dengan ritme kerja yang ramah otak.",
    category: "Produktivitas",
    readMinutes: 4,
    content:
      "Coba kerja fokus 25 menit, break 5 menit, ulang 3 sampai 4 kali. Cara ini ngurangin tekanan untuk selalu on fire seharian. Pilih satu prioritas utama dulu, bukan semuanya sekaligus. Konsistensi kecil lebih sustainable daripada maraton dadakan.",
  },
  {
    title: "Tidur Lebih Nyenyak Buat Otak yang Nggak Mau Diam",
    slug: "tidur-nyenyak-otak-rame",
    excerpt: "Ritual malam sederhana yang bantu tidur lebih teratur.",
    category: "Tidur",
    readMinutes: 5,
    content:
      "Satu jam sebelum tidur, redupkan layar dan ganti aktivitas ke hal low stimulation. Kamu bisa journaling singkat: apa yang kamu syukuri, apa yang bikin tegang, dan apa langkah kecil besok. Rutinitas yang berulang kasih sinyal aman ke tubuh untuk istirahat.",
  },
  {
    title: "Cara Minta Tolong Tanpa Merasa Merepotkan",
    slug: "cara-minta-tolong",
    excerpt: "Minta bantuan adalah skill, bukan kelemahan.",
    category: "Relasi",
    readMinutes: 4,
    content:
      "Mulai dari permintaan spesifik: teman, boleh temenin aku video call 10 menit? Orang lain lebih mudah bantu saat konteksnya jelas. Kamu nggak harus nunggu krisis untuk minta dukungan. Justru pencegahan itu lebih sehat.",
  },
  {
    title: "Detoks Notifikasi untuk Nurunin Cemas",
    slug: "detoks-notifikasi-cemas",
    excerpt: "Notifikasi nonstop bikin otak waspada terus-terusan.",
    category: "Overthinking",
    readMinutes: 5,
    content:
      "Coba atur notifikasi penting saja. Jadwalkan jam cek chat biar kamu tetap reachable tanpa kewalahan. Ruang hening digital bisa bantu menurunkan alertness yang berlebihan. Cemas tidak hilang instan, tapi beban bisa berkurang.",
  },
  {
    title: "Self-Compassion Saat Lagi Ngerasa Gagal",
    slug: "self-compassion-saat-gagal",
    excerpt: "Ngomong ke diri sendiri sebaik kamu ngomong ke sahabatmu.",
    category: "Percaya Diri",
    readMinutes: 6,
    content:
      "Waktu gagal, kita sering jadi hakim paling keras untuk diri sendiri. Coba ganti kalimat batin: aku lagi belajar, bukan aku gagal total. Self-compassion bukan memanjakan diri, tapi memberi ruang pulih agar bisa lanjut dengan energi lebih sehat.",
  },
  {
    title: "Checklist Reset 10 Menit Saat Hari Terasa Berat",
    slug: "checklist-reset-10-menit",
    excerpt: "Langkah cepat untuk menurunkan overwhelm.",
    category: "Burnout",
    readMinutes: 3,
    content:
      "Minum air, tarik napas 2 menit, rapikan meja kecil, dan pilih satu tugas paling ringan. Reset singkat ini bantu kamu balik punya kontrol. Kamu nggak harus menyelesaikan semuanya hari ini. Satu langkah cukup.",
  },
];

const videos = [
  {
    title: "Latihan Napas 2 Menit Buat Redain Cemas",
    slug: "latihan-napas-2-menit",
    description: "Video singkat breathing exercise yang gampang diikuti kapan pun.",
    youtubeUrl: "https://www.youtube.com/watch?v=SEfs5TJZ6Nk",
    category: "Overthinking",
    duration: "2:10",
  },
  {
    title: "Grounding Cepat Saat Panik",
    slug: "grounding-saat-panik",
    description: "Teknik grounding buat balik ke momen sekarang.",
    youtubeUrl: "https://www.youtube.com/watch?v=30VMIEmA114",
    category: "Stres",
    duration: "4:20",
  },
  {
    title: "Body Scan Sebelum Tidur",
    slug: "body-scan-sebelum-tidur",
    description: "Relaksasi tubuh untuk bantu tidur lebih tenang.",
    youtubeUrl: "https://www.youtube.com/watch?v=ihO02wUzgkc",
    category: "Tidur",
    duration: "8:00",
  },
  {
    title: "Journaling Prompt Saat Overthinking",
    slug: "journaling-prompt-overthinking",
    description: "Panduan journaling reflektif biar pikiran lebih terstruktur.",
    youtubeUrl: "https://www.youtube.com/watch?v=dArgOrm98Bk",
    category: "Overthinking",
    duration: "6:15",
  },
  {
    title: "Self-Esteem Reset: Mulai dari Hal Kecil",
    slug: "self-esteem-reset",
    description: "Latihan praktis untuk bangun rasa percaya diri yang sehat.",
    youtubeUrl: "https://www.youtube.com/watch?v=w-HYZv6HzAs",
    category: "Percaya Diri",
    duration: "7:30",
  },
  {
    title: "Stretching Anti Kaku Buat Anak Deadline",
    slug: "stretching-anak-deadline",
    description: "Gerakan ringan 5 menit untuk jeda saat kerja/belajar.",
    youtubeUrl: "https://www.youtube.com/watch?v=4BOTvaRaDjI",
    category: "Burnout",
    duration: "5:05",
  },
  {
    title: "Komunikasi Asertif dalam Relasi",
    slug: "komunikasi-asertif-relasi",
    description: "Belajar ngomong jujur tanpa nyerang.",
    youtubeUrl: "https://www.youtube.com/watch?v=9-zQxEV7cA0",
    category: "Relasi",
    duration: "9:12",
  },
  {
    title: "Pomodoro Study Session 25 Menit",
    slug: "pomodoro-study-25",
    description: "Belajar fokus pakai ritme kerja yang stabil.",
    youtubeUrl: "https://www.youtube.com/watch?v=4NhKWZpkw1Q",
    category: "Produktivitas",
    duration: "25:00",
  },
  {
    title: "Morning Check-In: Mood + Niat Harian",
    slug: "morning-checkin-mood",
    description: "Rutinitas pagi 3 menit buat set tone harimu.",
    youtubeUrl: "https://www.youtube.com/watch?v=inpok4MKVLM",
    category: "Produktivitas",
    duration: "3:40",
  },
  {
    title: "Night Routine Anti Overwhelm",
    slug: "night-routine-anti-overwhelm",
    description: "Ritual malam singkat buat bantu tubuh dan pikiran winding down.",
    youtubeUrl: "https://www.youtube.com/watch?v=ZToicYcHIOU",
    category: "Tidur",
    duration: "6:45",
  },
];

const quests = [
  {
    title: "Jurnal 3 menit",
    slug: "jurnal-3-menit",
    description: "Tulis apa yang kamu rasakan sekarang, tanpa filter.",
    type: "DAILY",
    xpReward: 30,
  },
  {
    title: "Tarik napas 2 menit",
    slug: "tarik-napas-2-menit",
    description: "Ikuti pola napas 4-4-6 selama 2 menit.",
    type: "DAILY",
    xpReward: 25,
  },
  {
    title: "Minum air 6 gelas",
    slug: "minum-air-6-gelas",
    description: "Hydration check biar badan dan otak tetap fit.",
    type: "DAILY",
    xpReward: 20,
  },
  {
    title: "Tidur sebelum 23:30",
    slug: "tidur-sebelum-2330",
    description: "Kurangi screen-time malam dan tidur lebih awal.",
    type: "WEEKLY",
    xpReward: 45,
  },
];

async function main() {
  const demoPassword = await hash("Tenang123!", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@tenangaja.id" },
    update: {
      name: "Demo Tenang",
      passwordHash: demoPassword,
    },
    create: {
      email: "demo@tenangaja.id",
      name: "Demo Tenang",
      passwordHash: demoPassword,
    },
  });

  await prisma.profile.upsert({
    where: { userId: user.id },
    update: {
      nickname: "Kak Demo",
      ageRange: "A18_20",
      preferences: JSON.stringify(["cemas", "burnout", "self-esteem"]),
      anonymousMode: true,
    },
    create: {
      userId: user.id,
      nickname: "Kak Demo",
      ageRange: "A18_20",
      preferences: JSON.stringify(["cemas", "burnout", "self-esteem"]),
      anonymousMode: true,
    },
  });

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: article,
      create: article,
    });
  }

  for (const video of videos) {
    await prisma.video.upsert({
      where: { slug: video.slug },
      update: video,
      create: video,
    });
  }

  for (const quest of quests) {
    await prisma.quest.upsert({
      where: { slug: quest.slug },
      update: quest,
      create: quest,
    });
  }

  const today = new Date();
  const moodSeeds = [
    { dayOffset: 0, mood: "??", energy: 4, note: "Lumayan fokus kuliah hari ini." },
    { dayOffset: 1, mood: "??", energy: 4, note: "Tidur lebih cepat, jadi kebantu." },
    { dayOffset: 2, mood: "??", energy: 2, note: "Agak kewalahan tugas." },
    { dayOffset: 3, mood: "??", energy: 3, note: "Banyak mikir malam." },
    { dayOffset: 4, mood: "??", energy: 4, note: "Napas 2 menit works." },
  ];

  for (const item of moodSeeds) {
    const createdAt = new Date(today);
    createdAt.setDate(today.getDate() - item.dayOffset);
    const exists = await prisma.moodEntry.findFirst({
      where: {
        userId: user.id,
        createdAt: {
          gte: new Date(createdAt.getFullYear(), createdAt.getMonth(), createdAt.getDate()),
          lt: new Date(createdAt.getFullYear(), createdAt.getMonth(), createdAt.getDate() + 1),
        },
      },
    });
    if (!exists) {
      await prisma.moodEntry.create({
        data: {
          userId: user.id,
          mood: item.mood,
          energy: item.energy,
          note: item.note,
          createdAt,
        },
      });
    }
  }

  const samplePost = await prisma.communityPost.upsert({
    where: { id: "cm0seedpost0000000000000001" },
    update: {},
    create: {
      id: "cm0seedpost0000000000000001",
      userId: user.id,
      title: "Kalian punya tips biar nggak overthinking sebelum tidur?",
      content:
        "Aku sering kebangun terus mikir random hal. Lagi coba journaling 3 menit sih, lumayan kebantu. Ada rekomendasi lain?",
      category: "Tidur",
      moodTag: "??",
      anonymous: true,
      supportCount: 1,
    },
  });

  const existingComment = await prisma.comment.findFirst({
    where: { postId: samplePost.id, userId: user.id },
  });

  if (!existingComment) {
    await prisma.comment.create({
      data: {
        postId: samplePost.id,
        userId: user.id,
        anonymous: true,
        content: "Aku biasanya stop kafein setelah jam 4 sore. Efeknya kerasa banget.",
      },
    });
  }

  const existingVote = await prisma.vote.findUnique({
    where: {
      postId_userId: {
        postId: samplePost.id,
        userId: user.id,
      },
    },
  });

  if (!existingVote) {
    await prisma.vote.create({
      data: {
        postId: samplePost.id,
        userId: user.id,
        value: 1,
      },
    });
  }

  const existingResult = await prisma.testResult.findFirst({
    where: { userId: user.id, testType: "ANXIETY" },
  });

  if (!existingResult) {
    await prisma.testResult.create({
      data: {
        userId: user.id,
        testType: "ANXIETY",
        score: 11,
        category: "Sedang",
        answers: JSON.stringify([1, 2, 2, 1, 1, 2, 2, 0]),
      },
    });
  }

  console.log("Seed selesai. Akun demo: demo@tenangaja.id / Tenang123!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });



