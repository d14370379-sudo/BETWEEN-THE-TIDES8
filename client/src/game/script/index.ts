import type { ScriptNode } from "../types";
import { prologue } from "./prologue";
import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";

export const START_NODE = "p_card";
export const SCRIPT: ScriptNode[] = [...prologue, ...ch1, ...ch2, ...ch3, ...ch4, ...ch5];
export function validateScript(nodes: ScriptNode[] = SCRIPT) {
  const ids = new Set(nodes.map((n) => n.id)); const problems: string[] = [];
  nodes.forEach((node) => { const check = (target?: string) => { if (target && !ids.has(target)) problems.push(`${node.id} → ${target}（不存在）`); }; if (node.kind === "jump") check(node.to); if (node.kind === "say" || node.kind === "card") check(node.next); if (node.kind === "branch") { node.cases.forEach((c) => check(c.to)); check(node.fallback); } if (node.kind === "choice") node.options.forEach((o) => check(o.next)); });
  return problems;
}
export function reportScriptHealth() { const problems = validateScript(); if (problems.length) console.warn("[script] 劇情跳轉檢查失敗：\n" + problems.join("\n")); else console.info(`[script] ${SCRIPT.length} 個節點，跳轉檢查通過`); return problems; }
