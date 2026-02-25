export function calculateLevel(totalXp: number) {
  return Math.floor(totalXp / 100) + 1;
}

export function calculateProgressToNextLevel(totalXp: number) {
  return totalXp % 100;
}

export function calculateStreakFromDates(dates: Date[]) {
  if (dates.length === 0) return 0;

  const normalizedDates = Array.from(
    new Set(
      dates
        .map((date) => {
          const d = new Date(date);
          d.setHours(0, 0, 0, 0);
          return d.toISOString();
        })
        .sort((a, b) => (a > b ? -1 : 1)),
    ),
  ).map((iso) => new Date(iso));

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < normalizedDates.length; i += 1) {
    const compareDate = new Date(today);
    compareDate.setDate(today.getDate() - i);

    if (normalizedDates[i] && normalizedDates[i].getTime() === compareDate.getTime()) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

export function getBadges(streak: number, journalCount: number, totalXp: number) {
  const badges: string[] = [];

  if (streak >= 7) badges.push("7 Hari Konsisten");
  if (journalCount >= 10) badges.push("Jurnaling Warrior");
  if (totalXp >= 500) badges.push("XP Explorer");

  if (badges.length === 0) {
    badges.push("Langkah Pertama");
  }

  return badges;
}


