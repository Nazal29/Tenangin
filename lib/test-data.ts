export type TestQuestion = {
  id: string;
  question: string;
};

export type LocalTestType = "ANXIETY" | "STRESS" | "BURNOUT";

export const testDefinitions: Record<string, { title: string; type: LocalTestType; questions: TestQuestion[] }> = {
  anxiety: {
    title: "Tes Anxiety Ringan",
    type: "ANXIETY",
    questions: [
      { id: "a1", question: "Seberapa sering kamu merasa gugup tanpa alasan jelas?" },
      { id: "a2", question: "Pikiran buruk susah berhenti berputar?" },
      { id: "a3", question: "Tubuh terasa tegang (jantung cepat, tangan dingin)?" },
      { id: "a4", question: "Khawatir berlebihan tentang masa depan dekat?" },
      { id: "a5", question: "Sulit fokus karena rasa cemas?" },
      { id: "a6", question: "Menghindari aktivitas karena takut gagal/malu?" },
      { id: "a7", question: "Sulit rileks meski sedang istirahat?" },
      { id: "a8", question: "Tidur terganggu karena pikiran cemas?" },
    ],
  },
  stress: {
    title: "Tes Stress Ringan",
    type: "STRESS",
    questions: [
      { id: "s1", question: "Akhir-akhir ini kamu mudah tersinggung?" },
      { id: "s2", question: "Merasa beban harian terlalu menumpuk?" },
      { id: "s3", question: "Sulit istirahat karena pikiran kerja/tugas?" },
      { id: "s4", question: "Tubuh cepat lelah walau aktivitas biasa?" },
      { id: "s5", question: "Sering menunda karena merasa kewalahan?" },
      { id: "s6", question: "Sulit menikmati hal yang biasanya menyenangkan?" },
      { id: "s7", question: "Sakit kepala/tegang otot muncul lebih sering?" },
      { id: "s8", question: "Merasa waktu 24 jam tidak pernah cukup?" },
    ],
  },
  burnout: {
    title: "Tes Burnout Ringan",
    type: "BURNOUT",
    questions: [
      { id: "b1", question: "Merasa kosong secara emosional setelah aktivitas rutin?" },
      { id: "b2", question: "Motivasi turun drastis dalam beberapa minggu terakhir?" },
      { id: "b3", question: "Sulit merasa bangga atas hasil kerja/belajar sendiri?" },
      { id: "b4", question: "Mulai sinis terhadap tugas/kelas/kerjaan?" },
      { id: "b5", question: "Energi cepat habis meski hari baru dimulai?" },
      { id: "b6", question: "Sering merasa tidak efektif atau tidak mampu?" },
      { id: "b7", question: "Istirahat akhir pekan tidak cukup memulihkan?" },
      { id: "b8", question: "Pernah berpikir ingin kabur dari semua tanggung jawab?" },
      { id: "b9", question: "Rasa capek mental mengganggu relasi sosialmu?" },
    ],
  },
};

export function scoreToCategory(score: number, totalQuestions: number) {
  const maxScore = totalQuestions * 3;
  const lowThreshold = Math.floor(maxScore * 0.33);
  const mediumThreshold = Math.floor(maxScore * 0.66);

  if (score <= lowThreshold) return "Rendah";
  if (score <= mediumThreshold) return "Sedang";
  return "Tinggi";
}

export function categoryAdvice(category: string) {
  if (category === "Rendah") {
    return "Kamu lagi cukup oke. Tetap jaga ritme tidur, hidrasi, dan jeda istirahat.";
  }

  if (category === "Sedang") {
    return "Coba rutin latihan napas, journaling, dan kurangi beban multitasking berlebihan.";
  }

  return "Skormu tinggi. Kamu layak dapat dukungan lebih. Pertimbangkan ngobrol dengan psikolog/konselor profesional secepatnya.";
}


