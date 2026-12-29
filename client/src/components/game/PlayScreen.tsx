import { ART, BG_LABEL, CHARACTERS, TARGETS } from "@/game/characters";
import { getNode, isChoiceAvailable, resolveStoryText } from "@/game/engine";
import type { Settings } from "@/game/storage";
import type { GameState, SayNode, SpriteState } from "@/game/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Waveform } from "./Chrome";

export type PanelId = "status" | "codex" | "save" | "load" | "settings" | "backlog" | "menu" | "gallery";

interface Props {
  state: GameState;
  settings: Settings;
  auto: boolean;
  onAdvance: () => void;
  onChoose: (index: number) => void;
  onOpen: (panel: PanelId) => void;
  onToggleAuto: () => void;
}

const POS_ORDER: Record<SpriteState["pos"], number> = { left: 0, center: 1, right: 2 };

export default function PlayScreen({
  state,
  settings,
  auto,
  onAdvance,
  onChoose,
  onOpen,
  onToggleAuto,
}: Props) {
  const node = getNode(state.nodeId);
  const [shown, setShown] = useState(0);
  const [skip, setSkip] = useState(false);
  const [hideText, setHideText] = useState(false);
  const text = node.kind === "say" ? resolveStoryText(node.text, state) : "";
  const done = shown >= text.length;
  const timerRef = useRef<number | null>(null);

  const speakerId = node.kind === "say" ? node.speaker : undefined;
  const isNarration = speakerId === "narrator" || !speakerId;
  const speakerName =
    speakerId && speakerId !== "narrator" && speakerId !== "unknown"
      ? CHARACTERS[speakerId]?.name ?? ""
      : "";
  const speakerReading =
    speakerId && speakerId !== "narrator" && speakerId !== "unknown"
      ? CHARACTERS[speakerId]?.reading ?? ""
      : "";

  useEffect(() => {
    setShown(0);
  }, [state.nodeId]);

  useEffect(() => {
    if (node.kind !== "say") return;
    if (shown >= text.length) return;
    const delay = Math.max(4, settings.textSpeed);
    timerRef.current = window.setTimeout(() => setShown((s) => s + 1), delay);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [shown, text, settings.textSpeed, node.kind, state.nodeId]);

  const advance = useCallback(() => {
    if (node.kind === "say" && !done) {
      setShown(text.length);
      return;
    }
    onAdvance();
  }, [node.kind, done, text.length, onAdvance]);

  // 自動播放
  useEffect(() => {
    if (!auto || node.kind !== "say" || !done) return;
    const t = window.setTimeout(() => onAdvance(), settings.autoDelay);
    return () => window.clearTimeout(t);
  }, [auto, done, node.kind, settings.autoDelay, onAdvance, state.nodeId]);

  // SKIP 只跳過已讀對話，遇到選項時會自然停下。
  useEffect(() => {
    if (!skip || node.kind !== "say") return;
    if (!done) {
      setShown(text.length);
      return;
    }
    const timer = window.setTimeout(onAdvance, 90);
    return () => window.clearTimeout(timer);
  }, [skip, done, node.kind, text.length, onAdvance, state.nodeId]);

  // 鍵盤操作
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (node.kind === "choice") return;
        advance();
      }
      if (e.key === "Escape") onOpen("menu");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, node.kind, onOpen]);

  const sprites = useMemo(
    () => [...state.sprites].sort((a, b) => POS_ORDER[a.pos] - POS_ORDER[b.pos]),
    [state.sprites],
  );

  const speakingChar = speakerId && speakerId !== "narrator" ? speakerId : null;
  // 角色逐一出場：同一時間只保留目前說話者；旁白則優先顯示 Evan。
  const visibleSprite = useMemo(() => {
    if (speakingChar) return sprites.find((sprite) => sprite.char === speakingChar) ?? sprites[0] ?? null;
    return sprites.find((sprite) => sprite.char === "xingzhou") ?? sprites[0] ?? null;
  }, [sprites, speakingChar]);

  return (
    <div className="play-screen">
      <div className="scene" key={state.bg}>
        <img className="scene-bg" src={ART.bg[state.bg]} alt={BG_LABEL[state.bg]} />
        <div className="scene-veil" />
      </div>

      <div
        className="sprite-layer sprite-count-1"
        data-sprite-count="1"
      >
        {visibleSprite ? [visibleSprite].map((s) => {
          const char = CHARACTERS[s.char];
          if (!char?.portrait) return null;
          return (
            <div
              className={`sprite sprite-position-center`}
              data-position="center"
              key={`${s.char}-single`}
            >
              <img src={char.portrait} alt={char.name} />
            </div>
          );
        }) : null}
      </div>

      <header className="hud" style={node.kind === "choice" ? { display: "none" } : undefined}>
        <div className="hud-chapter">
          <span className="bar" />
          <span className="txt">{state.chapterTitle}</span>
          <span className="eyebrow hidden md:inline" style={{ letterSpacing: "0.3em" }}>
            {BG_LABEL[state.bg]}
          </span>
        </div>
        <div className="hud-right">
          <button className={`hud-btn${auto ? " on" : ""}`} onClick={onToggleAuto}>
            AUTO
          </button>
          <button className={`hud-btn${skip ? " on" : ""}`} onClick={() => setSkip((value) => !value)}>
            SKIP
          </button>
          <button className={`hud-btn${hideText ? " on" : ""}`} onClick={() => setHideText((value) => !value)}>
            HIDE
          </button>
          <button className="hud-btn desktop-only" onClick={() => onOpen("backlog")}>
            回顧
          </button>
          <button className="hud-btn desktop-only" onClick={() => onOpen("save")}>
            存檔
          </button>
          <button className="hud-btn desktop-only" onClick={() => onOpen("load")}>
            讀檔
          </button>
          <button className="hud-btn" onClick={() => onOpen("status")}>
            好感
          </button>
          <button className="hud-btn" onClick={() => onOpen("menu")}>
            選單
          </button>
        </div>
      </header>

      {node.kind === "choice" ? (
        <div className="choices">
          {node.prompt ? (
            <div className="choices-head">
              <span className="eyebrow">CHOICE</span>
              <span className="q">{node.prompt}</span>
            </div>
          ) : null}
          {node.options.map((opt, i) => {
            const available = isChoiceAvailable(opt, state);
            return (
              <button
                key={`${state.nodeId}-${i}`}
                className={`choice${available ? "" : " locked"}`}
                style={{ animationDelay: `${i * 70}ms` }}
                onClick={() => {
                  if (!available) return;
                  onChoose(i);
                }}
                disabled={!available}
              >
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="txt">{opt.text}</span>
                {opt.hint ? <span className="hint">{opt.hint}</span> : null}
                {!available && opt.lockedHint ? (
                  <span className="hint" style={{ color: "var(--warm)" }}>
                    {opt.lockedHint}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {node.kind === "say" ? (
        <div className={`dialogue-wrap${hideText ? " dialogue-hidden" : ""}`}>
          <div className="dialogue" onClick={advance}>
            <span className="top-rule" />
            <div className="speaker">
              {isNarration ? (
                <span className="name" style={{ color: CHARACTERS.xingzhou.color }}>
                  {state.protagonistName || CHARACTERS.xingzhou.name}
                </span>
              ) : (
                <>
                  <span className="dot" />
                  <span className="name" style={{ color: CHARACTERS[speakerId as keyof typeof CHARACTERS]?.color }}>
                    {speakerName}
                  </span>
                  <span className="reading">{speakerReading}</span>
                </>
              )}
            </div>
            <p className={`line${isNarration ? " narration" : ""}`}>
              {text.slice(0, shown)}
              {!done ? <span className="caret" /> : null}
            </p>
            <div className="advance">
              {done ? "點擊繼續" : "點擊顯示全文"}
              <span className="tri" />
            </div>
          </div>
        </div>
      ) : null}

      {node.kind === "card" ? (
        <div className="chapter-card" onClick={onAdvance}>
          <Waveform className="wave text-[var(--ice)]" />
          <div className="num">{node.subtitle ?? "CHAPTER"}</div>
          <div className="title">{node.title}</div>
          <div className="sub">{state.chapterTitle}</div>
          <div className="hint">點擊進入</div>
        </div>
      ) : null}
    </div>
  );
}
