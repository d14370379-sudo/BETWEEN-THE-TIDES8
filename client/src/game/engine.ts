import { SCRIPT, START_NODE } from "./script";
import type { ChoiceNode, Effects, GameState, ScriptNode, TargetId, ProtagonistPersonality } from "./types";

const INDEX = new Map<string, number>();
SCRIPT.forEach((node, i) => { if (INDEX.has(node.id)) console.warn(`[script] duplicated node id: ${node.id}`); INDEX.set(node.id, i); });
export function getNode(id: string): ScriptNode { const i = INDEX.get(id); if (i === undefined) throw new Error(`找不到劇情節點：${id}`); return SCRIPT[i]; }
function sequenceNext(id: string): string | null { const i = INDEX.get(id); return i === undefined ? null : SCRIPT[i + 1]?.id ?? null; }

export function createInitialState(config: { protagonistName?: string; protagonistPersonality?: ProtagonistPersonality } = {}): GameState {
  const now = Date.now();
  const base: GameState = {
    nodeId: START_NODE, protagonistName: "Evan Hayes", protagonistPersonality: config.protagonistPersonality ?? "gentle",
    personalityScores: { gentle: 0, ice: 0, flirt: 0 },
    affection: { jitang: 25, luzhao: 30, jiangyan: 25 }, trust: { jitang: 5, luzhao: 10, jiangyan: 10 },
    creation: 10, flags: {}, unlocked: { xz_identity: true }, chapterId: "prologue",
    chapterTitle: "序章・故事的起點", bg: "apartment", sprites: [], route: "none", history: [], endingId: null,
    seen: {}, startedAt: now, updatedAt: now,
  };
  return enterNode(base, START_NODE);
}

export function normalizeState(state: GameState): GameState {
  return {
    ...state, protagonistName: "Evan Hayes", protagonistPersonality: state.protagonistPersonality ?? "gentle",
    personalityScores: { gentle: state.personalityScores?.gentle ?? 0, ice: state.personalityScores?.ice ?? 0, flirt: state.personalityScores?.flirt ?? 0 },
    affection: { jitang: state.affection?.jitang ?? 25, luzhao: state.affection?.luzhao ?? 30, jiangyan: state.affection?.jiangyan ?? 25 },
    trust: { jitang: state.trust?.jitang ?? 5, luzhao: state.trust?.luzhao ?? 10, jiangyan: state.trust?.jiangyan ?? 10 },
    flags: { ...state.flags }, unlocked: { ...state.unlocked }, seen: { ...state.seen }, history: state.history ?? [],
  };
}
export function resolveStoryText(text: string, state: GameState) { return text.replaceAll("{{protagonist}}", state.protagonistName || "Evan Hayes"); }
function clamp(value: number, min = 0, max = 100) { return Math.max(min, Math.min(max, value)); }
function dominantPersonality(scores: Record<ProtagonistPersonality, number>, fallback: ProtagonistPersonality) { return (["gentle", "ice", "flirt"] as ProtagonistPersonality[]).reduce((best, key) => scores[key] > scores[best] ? key : best, fallback); }

export function applyEffects(state: GameState, effects?: Effects): GameState {
  if (!effects) return state;
  const next: GameState = { ...state, affection: { ...state.affection }, trust: { ...state.trust }, personalityScores: { ...state.personalityScores }, flags: { ...state.flags }, unlocked: { ...state.unlocked } };
  Object.entries(effects.aff ?? {}).forEach(([key, delta = 0]) => { const id = key as TargetId; next.affection[id] = clamp(next.affection[id] + delta); if (!effects.trust?.[id] && delta) next.trust[id] = clamp(next.trust[id] + (delta > 0 ? 1 : -1)); });
  Object.entries(effects.trust ?? {}).forEach(([key, delta = 0]) => { const id = key as TargetId; next.trust[id] = clamp(next.trust[id] + delta); });
  if (typeof effects.creation === "number") next.creation = clamp(next.creation + effects.creation);
  Object.entries(effects.personality ?? {}).forEach(([key, delta = 0]) => { next.personalityScores[key as ProtagonistPersonality] += delta; });
  if (effects.personality) next.protagonistPersonality = dominantPersonality(next.personalityScores, next.protagonistPersonality);
  effects.set?.forEach((flag) => { next.flags[flag] = true; }); effects.clear?.forEach((flag) => { delete next.flags[flag]; }); effects.unlock?.forEach((key) => { next.unlocked[key] = true; });
  return next;
}
function inferPersonality(text: string): Effects["personality"] { const p: NonNullable<Effects["personality"]> = {}; if (/(安慰|陪|相信|照顧|保護|理解|留下|道歉|關心|聽你|尊重)/.test(text)) p.gentle = 1; if (/(拒絕|離開|不需要|保持距離|沉默|冷淡|自己|界線|不原諒)/.test(text)) p.ice = 1; if (/(調情|曖昧|逗|撩|吻|靠近|玩笑|約會|心動)/.test(text)) p.flirt = 1; return p; }

export function enterNode(state: GameState, id: string): GameState {
  let current = id; let next = normalizeState(state);
  for (let guard = 0; guard < 500; guard += 1) {
    const node = getNode(current); next = { ...next, nodeId: current, updatedAt: Date.now(), seen: { ...next.seen, [current]: true } };
    if (node.chapter) next.chapterId = node.chapter; if (node.chapterTitle) next.chapterTitle = node.chapterTitle; if (node.bg) next.bg = node.bg; if (node.sprites) next.sprites = node.sprites; if (node.effects) next = applyEffects(next, node.effects);
    if (node.kind === "jump") { current = node.to; continue; } if (node.kind === "branch") { current = node.cases.find((c) => c.when(next))?.to ?? node.fallback; continue; } if (node.kind === "ending") { next.endingId = node.ending; return next; }
    if (node.kind === "say") { next.history = [...next.history, { nodeId: node.id, speaker: node.speaker, text: resolveStoryText(node.text, next) }].slice(-400); return next; } return next;
  }
  throw new Error("劇情節點解析超過上限，可能有循環跳轉");
}
export function advance(state: GameState): GameState { const node = getNode(state.nodeId); if (node.kind === "say" || node.kind === "card") { const target = node.next ?? sequenceNext(node.id); return target ? enterNode(state, target) : state; } return state; }
export interface ChoiceResult { state: GameState; affection: Partial<Record<TargetId, number>>; creation: number; unlocks: string[]; }
export function choose(state: GameState, optionIndex: number): ChoiceResult { const node = getNode(state.nodeId); if (node.kind !== "choice") return { state, affection: {}, creation: 0, unlocks: [] }; const option = node.options[optionIndex]; if (!option) return { state, affection: {}, creation: 0, unlocks: [] }; const after = applyEffects(state, { ...option.effects, personality: { ...inferPersonality(`${option.text} ${option.hint ?? ""}`), ...option.effects?.personality } }); const affection: Partial<Record<TargetId, number>> = {}; (Object.keys(after.affection) as TargetId[]).forEach((key) => { const delta = after.affection[key] - state.affection[key]; if (delta) affection[key] = delta; }); return { state: enterNode(after, option.next), affection, creation: after.creation - state.creation, unlocks: Object.keys(after.unlocked).filter((k) => !state.unlocked[k]) }; }
export function isChoiceAvailable(option: ChoiceNode["options"][number], state: GameState) { return !option.when || option.when(state); }
export function highestAffection(state: GameState): { id: TargetId; value: number } { return (Object.keys(state.affection) as TargetId[]).map((id) => ({ id, value: state.affection[id] })).sort((a, b) => b.value - a.value)[0]; }
export function totalNodes() { return SCRIPT.length; }
