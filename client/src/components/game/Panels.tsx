import { ART, affectionStage, BG_LABEL, CHARACTERS, TARGETS } from "@/game/characters";
import { ENDINGS, ENDING_MAP, ENDING_TYPE_LABEL } from "@/game/endings";
import { deleteSave, formatTime, type SaveData, type Settings, type SlotId } from "@/game/storage";
import type { CharId, GameState, TargetId } from "@/game/types";
import { useState } from "react";
import { Modal, Rule, SectionLabel } from "./Chrome";

const CHAR_ORDER: CharId[] = ["xingzhou", "jitang", "luzhao", "jiangyan"];

/* ---------------- 好感度 ---------------- */

export function StatusPanel({ state, onClose }: { state: GameState; onClose: () => void }) {
  return (
    <Modal title="關係狀態" sub="AFFECTION / TRUST / CREATION" onClose={onClose} narrow>
      <SectionLabel>攻略對象</SectionLabel>
      {TARGETS.map((id) => {
        const value = state.affection[id];
        const stage = affectionStage(id, value);
        return (
          <div className="stat-row" key={id}>
            <div className="stat-name">{CHARACTERS[id].name}</div>
            <div className="stat-bar">
              <i style={{ width: `${value}%`, background: CHARACTERS[id].color }} />
            </div>
            <div className="stat-val">{value} / 100</div>
            <div className="stat-stage">
              <strong style={{ fontWeight: 500, color: "var(--ice-deep)", letterSpacing: "0.14em" }}>
                {stage.label}
              </strong>
                {stage.text}
            </div>
            <div className="stat-trust" aria-label={`${CHARACTERS[id].name} 信任值`}>
              <span>信任</span>
              <div className="stat-bar trust-bar"><i style={{ width: `${state.trust[id]}%` }} /></div>
              <span>{state.trust[id]}</span>
            </div>
          </div>
        );
      })}

      <div style={{ marginTop: 22 }}>
        <SectionLabel>創作狀態</SectionLabel>
        <div className="stat-row">
        <div className="stat-name">{state.protagonistName || CHARACTERS.xingzhou.name}</div>
          <div className="stat-bar">
            <i style={{ width: `${state.creation}%`, background: "var(--ice-deep)" }} />
          </div>
          <div className="stat-val">{state.creation} / 100</div>
          <div className="stat-stage">
            {state.creation >= 70
              ? "你已經知道海岸作品要往哪裡去。"
              : state.creation >= 45
                ? "手指開始自己往下走，但你還不敢完成。"
                : "草圖已經展開，但你還沒有選擇終點。"}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 22, fontSize: 11, lineHeight: 2, color: "var(--ink-mute)", letterSpacing: "0.05em" }}>
        好感度與創作力會影響能進入的路線與最後的結局。同一句話，對不同的人說，效果並不一樣。
      </div>
    </Modal>
  );
}

/* ---------------- 角色資料 ---------------- */

export function CodexPanel({
  state,
  codexUnlocked,
  onClose,
}: {
  state: GameState | null;
  codexUnlocked: string[];
  onClose: () => void;
}) {
  const [active, setActive] = useState<CharId>("xingzhou");
  const char = CHARACTERS[active];
  const unlocked = new Set<string>([...codexUnlocked, ...Object.keys(state?.unlocked ?? {})]);
  const isTarget = (id: CharId): id is TargetId => TARGETS.includes(id as TargetId);

  return (
    <Modal title="角色資料" sub="PERSONNEL FILE" onClose={onClose}>
      <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="codex-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {CHAR_ORDER.map((id) => {
              const c = CHARACTERS[id];
              return (
                <button
                  key={id}
                  className={`codex-card${active === id ? " active" : ""}`}
                  onClick={() => setActive(id)}
                >
                  <div className={`codex-portrait${c.portrait ? "" : " empty"}`}>
                    {c.portrait ? (
                      <img src={c.portrait} alt={c.name} />
                    ) : (
                      <span>NO PORTRAIT</span>
                    )}
                  </div>
                  <div className="codex-name">{c.name}</div>
                  <div className="codex-role">
                    {c.age} 歲 · {c.job.split("・")[0]}
                  </div>
                </button>
              );
            })}
          </div>

          {isTarget(active) && state ? (
            <div style={{ marginTop: 18 }}>
              <SectionLabel>目前好感度</SectionLabel>
              <div className="stat-row" style={{ paddingTop: 4 }}>
                <div className="stat-name">{char.name}</div>
                <div className="stat-bar">
                  <i style={{ width: `${state.affection[active]}%`, background: char.color }} />
                </div>
              <div className="stat-val">{state.affection[active]}</div>
              </div>
              <div className="stat-row" style={{ paddingTop: 0 }}>
                <div className="stat-name">信任</div>
                <div className="stat-bar trust-bar"><i style={{ width: `${state.trust[active]}%` }} /></div>
                <div className="stat-val">{state.trust[active]}</div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="detail">
          <h3>{char.name}</h3>
          <div className="reading">{char.reading}</div>
          <p style={{ marginTop: 14, fontSize: 13, lineHeight: 2, color: "var(--ink-soft)" }}>
            {char.tagline}
          </p>
          <Rule style={{ margin: "16px 0" }} />

          <div className="grid grid-cols-2 gap-x-6 gap-y-2" style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>
            <div>年齡　{char.age}</div>
            <div>身高　{char.height}</div>
            <div className="col-span-2">身分　{char.job}</div>
          </div>

          <div className="detail-section">
            <div className="k">性格</div>
            <div className="v">{char.personality}</div>
          </div>
          <div className="detail-section">
            <div className="k">背景</div>
            <div className="v">{char.background}</div>
          </div>
          <div className="detail-section">
            <div className="k">價值觀</div>
            <div className="v">{char.values}</div>
          </div>
          <div className="detail-section">
            <div className="k">戀愛觀</div>
            <div className="v">{char.love}</div>
          </div>
          <div className="detail-section">
            <div className="k">說話方式</div>
            <div className="v">{char.speech}</div>
          </div>

          <div className="detail-section">
            <div className="k">關係</div>
            {char.relations.map((rel) => {
              const locked = rel.key ? !unlocked.has(rel.key) : false;
              return (
                <div key={rel.with} style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: 12, letterSpacing: "0.12em", color: "var(--ink)" }}>
                    {CHARACTERS[rel.with].name}
                  </span>
                  <div className="v" style={{ fontSize: 12.5 }}>
                    {locked ? "（尚未解鎖）" : rel.text}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="detail-section">
            <div className="k">檔案</div>
            {char.secrets.map((s) => {
              const open = unlocked.has(s.key);
              return (
                <div key={s.key} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--ice-deep)", marginBottom: 4 }}>
                    {open ? s.label : "▓▓▓▓"}
                  </div>
                  {open ? (
                    <div className="v" style={{ fontSize: 12.5 }}>
                      {s.text}
                    </div>
                  ) : (
                    <div className="locked">隨著劇情推進解鎖。</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}

/* ---------------- 存檔 / 讀檔 ---------------- */

export function SaveLoadPanel({
  mode,
  saves,
  onSave,
  onLoad,
  onClose,
  onRefresh,
}: {
  mode: "save" | "load";
  saves: Record<SlotId, SaveData | null>;
  onSave: (slot: SlotId) => void;
  onLoad: (slot: SlotId) => void;
  onClose: () => void;
  onRefresh: () => void;
}) {
  const slots: { id: SlotId; label: string }[] = [
    { id: "auto", label: "AUTO" },
    { id: "1", label: "SLOT 01" },
    { id: "2", label: "SLOT 02" },
    { id: "3", label: "SLOT 03" },
  ];

  return (
    <Modal
      title={mode === "save" ? "存檔" : "讀取存檔"}
      sub={mode === "save" ? "SAVE GAME" : "LOAD GAME"}
      onClose={onClose}
      narrow
    >
      <div className="save-grid">
        {slots.map(({ id, label }) => {
          const data = saves[id];
          const isAuto = id === "auto";
          return (
            <div className="save-slot" key={id}>
              <div className="slot-no">{label}</div>
              <div>
                {data ? (
                  <>
                    <div className="slot-chapter">{data.chapterTitle}</div>
                    <div className="slot-preview">{data.preview || "（章節開頭）"}</div>
                    <div className="slot-time">
                      {formatTime(data.savedAt)}　紀 {data.affection.jitang} ／ 陸 {data.affection.luzhao} ／ 江{" "}
                      {data.affection.jiangyan}
                    </div>
                  </>
                ) : (
                  <div className="slot-chapter" style={{ color: "var(--ink-mute)", letterSpacing: "0.1em" }}>
                    空欄位
                  </div>
                )}
              </div>
              <div className="slot-actions">
                {mode === "save" ? (
                  <button
                    className="btn btn-small"
                    disabled={isAuto}
                    onClick={() => {
                      onSave(id);
                      onRefresh();
                    }}
                  >
                    {data ? "覆寫" : "儲存"}
                  </button>
                ) : (
                  <button
                    className="btn btn-small"
                    disabled={!data}
                    onClick={() => {
                      if (data) onLoad(id);
                    }}
                  >
                    讀取
                  </button>
                )}
                {data && !isAuto ? (
                  <button
                    className="btn btn-small"
                    onClick={() => {
                      deleteSave(id);
                      onRefresh();
                    }}
                  >
                    刪除
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16, fontSize: 10.5, lineHeight: 1.9, color: "var(--ink-mute)", letterSpacing: "0.06em" }}>
        存檔保存在此瀏覽器本機。AUTO 欄位會在每次推進劇情時自動更新。
      </div>
    </Modal>
  );
}

/* ---------------- 設定 ---------------- */

export function SettingsPanel({
  settings,
  onChange,
  onClose,
  onTitle,
  inGame,
}: {
  settings: Settings;
  onChange: (next: Settings) => void;
  onClose: () => void;
  onTitle: () => void;
  inGame: boolean;
}) {
  return (
    <Modal title="遊戲設定" sub="CONFIGURATION" onClose={onClose} narrow>
      <div className="setting-row">
        <div>
          <div className="setting-label">畫面比例</div>
          <div className="setting-desc">自動適配，或手動切換閱讀版面。</div>
        </div>
        <div className="layout-switcher" role="group" aria-label="畫面比例">
          {(["auto", "desktop", "mobile"] as const).map((mode) => (
            <button key={mode} className={`layout-choice${settings.layoutMode === mode ? " active" : ""}`} onClick={() => onChange({ ...settings, layoutMode: mode })}>
              {mode === "auto" ? "自動" : mode === "desktop" ? "電腦 16:9" : "手機 9:16"}
            </button>
          ))}
        </div>
      </div>

      <div className="setting-row">
        <div>
          <div className="setting-label">文字速度</div>
          <div className="setting-desc">調整對話逐字顯示的速度。</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 10, color: "var(--ink-mute)" }}>慢</span>
          <input
            type="range"
            min={6}
            max={60}
            step={2}
            value={66 - settings.textSpeed}
            onChange={(e) => onChange({ ...settings, textSpeed: 66 - Number(e.target.value) })}
          />
          <span style={{ fontSize: 10, color: "var(--ink-mute)" }}>快</span>
        </div>
      </div>

      <div className="setting-row">
        <div>
          <div className="setting-label">自動播放停留</div>
          <div className="setting-desc">每一句唸完後停留的時間。</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 10, color: "var(--ink-mute)" }}>短</span>
          <input
            type="range"
            min={700}
            max={3200}
            step={100}
            value={settings.autoDelay}
            onChange={(e) => onChange({ ...settings, autoDelay: Number(e.target.value) })}
          />
          <span style={{ fontSize: 10, color: "var(--ink-mute)" }}>長</span>
        </div>
      </div>

      <div className="setting-row">
        <div>
          <div className="setting-label">環境音</div>
          <div className="setting-desc">由瀏覽器即時合成的低頻氛圍音，隨場景變化。</div>
        </div>
        <button
          className={`toggle${settings.bgm ? " on" : ""}`}
          onClick={() => onChange({ ...settings, bgm: !settings.bgm })}
          aria-label="切換環境音"
        >
          <i />
        </button>
      </div>

      <div className="setting-row">
        <div>
          <div className="setting-label">操作音效</div>
          <div className="setting-desc">點擊與選項的細微聲響。</div>
        </div>
        <button
          className={`toggle${settings.sfx ? " on" : ""}`}
          onClick={() => onChange({ ...settings, sfx: !settings.sfx })}
          aria-label="切換音效"
        >
          <i />
        </button>
      </div>

      {inGame ? (
        <div style={{ marginTop: 18, display: "flex", justifyContent: "flex-end" }}>
          <button className="btn btn-small" onClick={onTitle}>
            回到標題畫面
          </button>
        </div>
      ) : null}
    </Modal>
  );
}

/* ---------------- 回顧 ---------------- */

export function BacklogPanel({ state, onClose }: { state: GameState; onClose: () => void }) {
  const lines = [...state.history].reverse().slice(0, 120);
  return (
    <Modal title="對話回顧" sub="BACKLOG" onClose={onClose}>
      {lines.length === 0 ? (
        <div className="locked">還沒有任何對話。</div>
      ) : (
        lines.map((line, i) => {
          const who =
            line.speaker && line.speaker !== "narrator" && line.speaker !== "unknown"
              ? CHARACTERS[line.speaker as CharId]?.name ?? ""
              : state.protagonistName || CHARACTERS.xingzhou.name;
          return (
            <div className="backlog-line" key={`${line.nodeId}-${i}`}>
              <div className="who">{who}</div>
              <div className="what">{line.text}</div>
            </div>
          );
        })
      )}
    </Modal>
  );
}

/* ---------------- 結局收藏 ---------------- */

export function GalleryPanel({
  unlocked,
  onClose,
  protagonistName,
}: {
  unlocked: string[];
  onClose: () => void;
  protagonistName?: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const detail = selected ? ENDING_MAP[selected] : null;
  const open = new Set(unlocked);

  if (detail && open.has(detail.id)) {
    return (
      <Modal title={`結局 ${String(detail.index).padStart(2, "0")}`} sub={ENDING_TYPE_LABEL[detail.type]} onClose={onClose}>
        <button className="btn btn-small" onClick={() => setSelected(null)} style={{ marginBottom: 18 }}>
          ← 回到列表
        </button>
        <h3 style={{ margin: 0, fontSize: 26, fontWeight: 300, letterSpacing: "0.2em" }}>{detail.name}</h3>
        <div style={{ marginTop: 8, fontSize: 12, color: "var(--ice-deep)", letterSpacing: "0.08em" }}>
          {detail.tagline}
        </div>
        <div className="ending-body">
          {detail.paragraphs.map((p, i) => (
            <p key={i}>{p.replaceAll("{{protagonist}}", protagonistName || "Evan Hayes")}</p>
          ))}
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="結局收藏" sub={`${unlocked.length} / ${ENDINGS.length} COLLECTED`} onClose={onClose}>
      <div className="gallery-grid">
        {ENDINGS.map((e) => {
          const got = open.has(e.id);
          return (
            <button
              key={e.id}
              className={`gallery-item${got ? " unlocked" : " locked"}`}
              style={{ border: 0, textAlign: "left", cursor: got ? "pointer" : "default" }}
              onClick={() => got && setSelected(e.id)}
            >
              <div className="idx">{String(e.index).padStart(2, "0")}</div>
              <div>
                <div className="name">{got ? e.name : "未達成"}</div>
                <div className="type">{got ? ENDING_TYPE_LABEL[e.type] : "LOCKED"}</div>
                {got ? <div className="tagline">{e.tagline}</div> : null}
              </div>
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 16, fontSize: 10.5, lineHeight: 1.9, color: "var(--ink-mute)" }}>
        共 12 個結局：三名角色各有 HE／OE／BE，另有兩個隱藏結局與一個共通壞結局。
      </div>
    </Modal>
  );
}

/* ---------------- 遊戲中選單 ---------------- */

export function MenuPanel({
  onClose,
  onOpen,
  onTitle,
}: {
  onClose: () => void;
  onOpen: (panel: "status" | "codex" | "save" | "load" | "settings" | "backlog" | "gallery") => void;
  onTitle: () => void;
}) {
  const items: { label: string; meta: string; action: () => void }[] = [
    { label: "繼續遊戲", meta: "RESUME", action: onClose },
    { label: "好感度", meta: "STATUS", action: () => onOpen("status") },
    { label: "角色資料", meta: "PERSONNEL", action: () => onOpen("codex") },
    { label: "對話回顧", meta: "BACKLOG", action: () => onOpen("backlog") },
    { label: "存檔", meta: "SAVE", action: () => onOpen("save") },
    { label: "讀取存檔", meta: "LOAD", action: () => onOpen("load") },
    { label: "結局收藏", meta: "ENDINGS", action: () => onOpen("gallery") },
    { label: "遊戲設定", meta: "CONFIG", action: () => onOpen("settings") },
    { label: "回到標題畫面", meta: "TITLE", action: onTitle },
  ];
  return (
    <Modal title="選單" sub="PAUSE" onClose={onClose} narrow>
      <div className="menu-list" style={{ marginTop: 0, maxWidth: "none" }}>
        {items.map((item, i) => (
          <button key={item.label} className="menu-item" onClick={item.action}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span className="label">{item.label}</span>
            <span className="meta">{item.meta}</span>
          </button>
        ))}
      </div>
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 10, color: "var(--ink-mute)" }}>
        <img src={ART.title} alt="" style={{ width: 46, height: 30, objectFit: "cover", opacity: 0.7 }} />
        <span style={{ fontSize: 10, letterSpacing: "0.16em" }}>潮聲之間 · {BG_LABEL.record}</span>
      </div>
    </Modal>
  );
}
