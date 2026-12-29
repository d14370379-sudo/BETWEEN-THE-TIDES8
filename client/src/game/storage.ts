import type { GameState } from "./types";

export type SlotId = "auto" | "1" | "2" | "3";

export interface SaveData {
  slot: SlotId;
  savedAt: number;
  state: GameState;
  chapterTitle: string;
  preview: string;
  affection: GameState["affection"];
}

export interface Settings {
  textSpeed: number; // 每字毫秒
  autoDelay: number; // 每句停留毫秒
  sfx: boolean;
  bgm: boolean;
  layoutMode: "auto" | "desktop" | "mobile";
}

export const DEFAULT_SETTINGS: Settings = {
  textSpeed: 26,
  autoDelay: 1500,
  sfx: true,
  bgm: true,
  layoutMode: "auto",
};

const SAVE_KEY = "chaosheng.saves.v1";
const SETTINGS_KEY = "chaosheng.settings.v1";
const ENDING_KEY = "chaosheng.endings.v1";
const CODEX_KEY = "chaosheng.codex.v1";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function readSaves(): Record<SlotId, SaveData | null> {
  const empty: Record<SlotId, SaveData | null> = { auto: null, "1": null, "2": null, "3": null };
  if (typeof window === "undefined") return empty;
  const stored = safeParse<Record<string, SaveData>>(window.localStorage.getItem(SAVE_KEY), {});
  return {
    auto: stored.auto ?? null,
    "1": stored["1"] ?? null,
    "2": stored["2"] ?? null,
    "3": stored["3"] ?? null,
  };
}

export function writeSave(slot: SlotId, state: GameState): SaveData {
  const saves = readSaves();
  const lastLine = [...state.history].reverse().find((line) => line.text.length > 0);
  const data: SaveData = {
    slot,
    savedAt: Date.now(),
    state,
    chapterTitle: state.chapterTitle,
    preview: lastLine ? lastLine.text.slice(0, 46) : "",
    affection: { ...state.affection },
  };
  saves[slot] = data;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
  }
  return data;
}

export function deleteSave(slot: SlotId) {
  const saves = readSaves();
  saves[slot] = null;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
  }
}

export function readSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  return { ...DEFAULT_SETTINGS, ...safeParse<Partial<Settings>>(window.localStorage.getItem(SETTINGS_KEY), {}) };
}

export function writeSettings(settings: Settings) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function readEndings(): string[] {
  if (typeof window === "undefined") return [];
  return safeParse<string[]>(window.localStorage.getItem(ENDING_KEY), []);
}

export function unlockEnding(id: string): string[] {
  const list = readEndings();
  if (!list.includes(id)) {
    list.push(id);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ENDING_KEY, JSON.stringify(list));
    }
  }
  return list;
}

export function readCodex(): string[] {
  if (typeof window === "undefined") return [];
  return safeParse<string[]>(window.localStorage.getItem(CODEX_KEY), []);
}

export function mergeCodex(keys: string[]): string[] {
  const list = new Set(readCodex());
  keys.forEach((k) => list.add(k));
  const merged = Array.from(list);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(CODEX_KEY, JSON.stringify(merged));
  }
  return merged;
}

export function formatTime(ts: number) {
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
