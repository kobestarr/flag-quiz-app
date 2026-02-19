export type Difficulty = "easy" | "medium" | "hard";
export type GameMode = "choice" | "type";
export type Screen = "login" | "home" | "play" | "results" | "recap";

export interface FlagEntry {
  code: string;
  name: string;
  difficulty: number;
}

export interface Question {
  flag: FlagEntry;
  options: FlagEntry[];
}

export interface AnswerRecord {
  flag: FlagEntry;
  playerAnswer: string | null;
  correct: boolean;
}

export interface FlagStats {
  correct: number;
  wrong: number;
  lastSeen: number;
}

export interface PlayerData {
  name: string;
  flagHistory: Record<string, FlagStats>;
}
