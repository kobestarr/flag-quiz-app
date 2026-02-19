import { Difficulty, FlagEntry, FlagStats, Question } from "./types";
import { getPool, QUESTIONS_PER_ROUND } from "./flag-data";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateQuestions(
  difficulty: Difficulty,
  history: Record<string, FlagStats>
): Question[] {
  const pool = getPool(difficulty);

  // Assign weights: never seen = 3, seen = 5 - (accuracy * 4)
  const weighted = pool.map((flag) => {
    const stats = history[flag.code];
    if (!stats || stats.correct + stats.wrong === 0) {
      return { flag, weight: 3 };
    }
    const accuracy = stats.correct / (stats.correct + stats.wrong);
    return { flag, weight: 5 - accuracy * 4 };
  });

  // Weighted random selection without replacement
  const selected: FlagEntry[] = [];
  const remaining = [...weighted];
  const count = Math.min(QUESTIONS_PER_ROUND, remaining.length);

  for (let i = 0; i < count; i++) {
    const totalWeight = remaining.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;

    for (let j = 0; j < remaining.length; j++) {
      random -= remaining[j].weight;
      if (random <= 0) {
        selected.push(remaining[j].flag);
        remaining.splice(j, 1);
        break;
      }
    }
  }

  // Generate questions with 4 multiple-choice options each
  return shuffle(selected).map((flag) => {
    const wrongOptions = shuffle(pool.filter((f) => f.code !== flag.code)).slice(0, 3);
    return {
      flag,
      options: shuffle([flag, ...wrongOptions]),
    };
  });
}
