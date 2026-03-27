export type RankTheme =
  | "greek"
  | "latin"
  | "persian"
  | "egyptian"
  | "roman";

export const POINTS_PER_LEVEL = 500;

const RANK_TITLES: Record<RankTheme, string[]> = {
  greek: [
    "Initiate of Delphi",
    "Aegis Bearer",
    "Bronze Myrmidon",
    "Owl Strategos",
    "Oracle Runner",
    "Labyrinth Warden",
    "Argonaut Prime",
    "Titan Vanguard",
    "Helios Ascendant",
    "Olympian Shadow",
  ],
  latin: [
    "Novicius",
    "Custos Noctis",
    "Discipulus Ferri",
    "Praeceptor Umbrae",
    "Quaestor Mentis",
    "Vigil Aeternus",
    "Legatus Arcani",
    "Magister Ignis",
    "Ascendens Solis",
    "Lux Imperii",
  ],
  persian: [
    "Cinder Novice",
    "Keeper of Asha",
    "Immortal Blade",
    "Lion of Persepolis",
    "Mithra Seer",
    "Simurgh Rider",
    "Sun Court Warden",
    "Faravahar Sentinel",
    "Throne Ascendant",
    "Shah of Embers",
  ],
  egyptian: [
    "Reed Initiate",
    "Scribe of Thoth",
    "Falcon Scout",
    "Ankh Keeper",
    "Jackal Warden",
    "Scarab Sentinel",
    "Eye of Ra",
    "Obelisk Guardian",
    "Solar Ascendant",
    "Heir of Ma'at",
  ],
  roman: [
    "Lupa Scout",
    "Mars Envoy",
    "Forum Keeper",
    "Eagle Tribune",
    "Laurel Centurion",
    "Vestal Warden",
    "Senate Shadow",
    "Legion Ascendant",
    "Sol Invictus",
    "Imperium Prime",
  ],
};

export function getRankTitles(theme: RankTheme) {
  return RANK_TITLES[theme];
}

export function getRankTheme(theme?: RankTheme | null): RankTheme {
  return theme ?? "greek";
}

export function calculateStreakFromDates(dates: string[]) {
  const uniqueDays = Array.from(
    new Set(
      dates.map((value) => {
        const date = new Date(value);
        date.setHours(0, 0, 0, 0);
        return date.getTime();
      }),
    ),
  ).sort((a, b) => b - a);

  if (uniqueDays.length === 0) return 0;

  let streak = 1;
  let cursor = uniqueDays[0];

  for (let index = 1; index < uniqueDays.length; index += 1) {
    const expectedPreviousDay = cursor - 24 * 60 * 60 * 1000;
    if (uniqueDays[index] !== expectedPreviousDay) break;
    streak += 1;
    cursor = uniqueDays[index];
  }

  return streak;
}

export function calculateStudyHours(
  sessions: Array<{ duration_seconds: number | null }> | null | undefined,
  fallbackActiveDays = 0,
) {
  const sessionSeconds =
    sessions?.reduce((sum, session) => sum + (session.duration_seconds ?? 0), 0) || 0;

  return sessionSeconds > 0
    ? Math.round(sessionSeconds / 3600)
    : Math.round(fallbackActiveDays * 1.5);
}

export function calculateNoctraScore({
  completedTopics,
  hoursLearned,
  streakDays,
}: {
  completedTopics: number;
  hoursLearned: number;
  streakDays: number;
}) {
  return completedTopics * 140 + hoursLearned * 35 + streakDays * 50;
}

export function getRankFromScore(score: number, theme?: RankTheme | null) {
  const activeTheme = getRankTheme(theme);
  const titles = getRankTitles(activeTheme);
  const level = Math.floor(score / POINTS_PER_LEVEL) + 1;
  const clampedIndex = Math.min(level - 1, titles.length - 1);
  const prestige = Math.max(level - titles.length, 0);
  const title =
    prestige > 0
      ? `${titles[clampedIndex]} · Ascension ${prestige + 1}`
      : titles[clampedIndex];
  const nextLevelScore = level * POINTS_PER_LEVEL;
  const pointsIntoLevel = score % POINTS_PER_LEVEL;
  const progress = (pointsIntoLevel / POINTS_PER_LEVEL) * 100;
  const nextTitle =
    level < titles.length
      ? titles[level]
      : `${titles[titles.length - 1]} · Ascension ${prestige + 2}`;

  return {
    theme: activeTheme,
    level,
    title,
    nextTitle,
    currentLevelScoreFloor: (level - 1) * POINTS_PER_LEVEL,
    nextLevelScore,
    pointsToNextLevel: nextLevelScore - score,
    progress,
  };
}
