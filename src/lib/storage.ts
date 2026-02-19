import { PlayerData, FlagStats } from "./types";

const PLAYER_KEY = "flagquiz_player";

export function getPlayer(): PlayerData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PLAYER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlayerData;
  } catch {
    return null;
  }
}

export function savePlayer(player: PlayerData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PLAYER_KEY, JSON.stringify(player));
}

export function clearPlayer(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PLAYER_KEY);
}

export function recordAnswer(playerName: string, code: string, correct: boolean): void {
  const player = getPlayer() || { name: playerName, flagHistory: {} };
  const prev = player.flagHistory[code] || { correct: 0, wrong: 0, lastSeen: 0 };
  player.flagHistory[code] = {
    correct: prev.correct + (correct ? 1 : 0),
    wrong: prev.wrong + (correct ? 0 : 1),
    lastSeen: Date.now(),
  };
  savePlayer(player);
}

export function getFlagHistory(): Record<string, FlagStats> {
  const player = getPlayer();
  return player?.flagHistory || {};
}
