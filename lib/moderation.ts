const bannedWords = [
  "bodoh",
  "tolol",
  "goblok",
  "bunuh",
  "mati aja",
  "self harm",
  "bacot",
  "anjing",
  "bangsat",
  "kontol",
  "memek",
];

export function containsBannedWords(text: string) {
  const normalized = text.toLowerCase();
  return bannedWords.some((word) => normalized.includes(word));
}

export function getBannedWordsHint() {
  return "Kontenmu mengandung kata yang tidak aman untuk komunitas. Coba edit dengan bahasa yang lebih suportif.";
}


