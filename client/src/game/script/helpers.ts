import type {
  BranchNode,
  CardNode,
  CharId,
  ChoiceNode,
  ChoiceOption,
  Effects,
  EndingNode,
  JumpNode,
  SayNode,
  ScriptNode,
  Speaker,
  SpriteState,
} from "../types";

type SayExtra = Partial<Omit<SayNode, "kind" | "id" | "speaker" | "text">>;

/** 台詞 */
export const N = (id: string, speaker: Speaker, text: string, extra: SayExtra = {}): SayNode => ({
  kind: "say",
  id,
  speaker,
  text,
  ...extra,
});

/** 旁白 */
export const T = (id: string, text: string, extra: SayExtra = {}): SayNode =>
  N(id, "narrator", text, extra);

/** 選項 */
export const C = (
  id: string,
  prompt: string,
  options: ChoiceOption[],
  extra: Partial<Omit<ChoiceNode, "kind" | "id" | "options" | "prompt">> = {},
): ChoiceNode => ({ kind: "choice", id, prompt, options, ...extra });

/** 單一選項 */
export const O = (
  text: string,
  next: string,
  effects?: Effects,
  extra: Partial<ChoiceOption> = {},
): ChoiceOption => ({ text, next, effects, ...extra });

/** 無條件跳轉 */
export const J = (id: string, to: string): JumpNode => ({ kind: "jump", id, to });

/** 條件分歧 */
export const B = (
  id: string,
  cases: { when: (s: import("../types").GameState) => boolean; to: string }[],
  fallback: string,
): BranchNode => ({ kind: "branch", id, cases, fallback });

/** 章節標題卡 */
export const CARD = (id: string, title: string, subtitle: string, next?: string): CardNode => ({
  kind: "card",
  id,
  title,
  subtitle,
  next,
});

export const END = (id: string, ending: string): EndingNode => ({ kind: "ending", id, ending });

/** 立繪配置 */
export const S = (
  ...args: (CharId | SpriteState["pos"] | (CharId | SpriteState["pos"])[])[]
): SpriteState[] => {
  const items = args.flat() as (CharId | SpriteState["pos"])[];
  const out: SpriteState[] = [];
  for (let i = 0; i < items.length; i += 2) {
    const char = items[i] as CharId;
    const pos = (items[i + 1] as SpriteState["pos"]) ?? "center";
    out.push({ char, pos });
  }
  return out;
};

/** 只留一位角色 */
export const only = (char: CharId): SpriteState[] => [{ char, pos: "center" }];

export const EMPTY: SpriteState[] = [];

export function assertUnique(nodes: ScriptNode[]) {
  const seen = new Set<string>();
  nodes.forEach((n) => {
    if (seen.has(n.id)) console.warn(`[script] duplicate id: ${n.id}`);
    seen.add(n.id);
  });
}
