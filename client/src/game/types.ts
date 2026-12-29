/** 《潮聲之間》自定劇本型別 */

export type TargetId = "jitang" | "luzhao" | "jiangyan";
export type CharId = "xingzhou" | TargetId;
export type Speaker = CharId | "narrator" | "unknown";
export type RouteId = TargetId | "solo" | "all" | "none";
export type ProtagonistPersonality = "gentle" | "ice" | "flirt";

export type BgId =
  | "record" | "seawall" | "hall" | "workshop" | "radio"
  | "rain" | "apartment" | "stage" | "dawn";

export interface SpriteState {
  char: CharId;
  pos: "left" | "center" | "right";
  dim?: boolean;
  expr?: "normal" | "smile" | "sad" | "angry" | "surprised";
}

export interface Effects {
  aff?: Partial<Record<TargetId, number>>;
  trust?: Partial<Record<TargetId, number>>;
  creation?: number;
  personality?: Partial<Record<ProtagonistPersonality, number>>;
  set?: string[];
  clear?: string[];
  unlock?: string[];
}

export interface HistoryLine { speaker?: string; text: string; nodeId: string; }

export interface GameState {
  nodeId: string;
  protagonistName: string;
  protagonistPersonality: ProtagonistPersonality;
  personalityScores: Record<ProtagonistPersonality, number>;
  affection: Record<TargetId, number>;
  trust: Record<TargetId, number>;
  creation: number;
  flags: Record<string, boolean>;
  unlocked: Record<string, boolean>;
  chapterId: string;
  chapterTitle: string;
  bg: BgId;
  sprites: SpriteState[];
  route: RouteId;
  history: HistoryLine[];
  endingId: string | null;
  seen: Record<string, boolean>;
  startedAt: number;
  updatedAt: number;
}

export interface ChoiceOption {
  text: string;
  hint?: string;
  effects?: Effects;
  next: string;
  when?: (s: GameState) => boolean;
  lockedHint?: string;
}

interface NodeBase {
  id: string;
  chapter?: string;
  chapterTitle?: string;
  bg?: BgId;
  sprites?: SpriteState[];
  effects?: Effects;
}
export interface SayNode extends NodeBase { kind: "say"; speaker?: Speaker; text: string; next?: string; }
export interface ChoiceNode extends NodeBase { kind: "choice"; prompt?: string; options: ChoiceOption[]; }
export interface JumpNode extends NodeBase { kind: "jump"; to: string; }
export interface BranchNode extends NodeBase { kind: "branch"; cases: { when: (s: GameState) => boolean; to: string }[]; fallback: string; }
export interface EndingNode extends NodeBase { kind: "ending"; ending: string; }
export interface CardNode extends NodeBase { kind: "card"; title: string; subtitle?: string; next?: string; }
export type ScriptNode = SayNode | ChoiceNode | JumpNode | BranchNode | EndingNode | CardNode;

export interface EndingDef {
  id: string; index: number; name: string; type: "HE" | "OE" | "BE" | "HIDDEN";
  target: RouteId; tagline: string; paragraphs: string[]; bg: BgId;
}

export interface CharacterDef {
  id: CharId; name: string; reading: string; age: number; job: string; height: string;
  color: string; portrait: string; tagline: string; personality: string; background: string;
  values: string; love: string; speech: string;
  secrets: { key: string; label: string; text: string }[];
  relations: { with: CharId; text: string; key?: string }[];
  stages?: { min: number; label: string; text: string }[];
}
