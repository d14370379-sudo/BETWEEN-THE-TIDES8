import EndingScreen from "@/components/game/EndingScreen";
import {
  BacklogPanel,
  CodexPanel,
  GalleryPanel,
  MenuPanel,
  SaveLoadPanel,
  SettingsPanel,
  StatusPanel,
} from "@/components/game/Panels";
import PlayScreen, { type PanelId } from "@/components/game/PlayScreen";
import TitleScreen from "@/components/game/TitleScreen";
import { playChime, playClick, resumeAudio, setAudioEnabled, startAmbience } from "@/game/audio";
import { ART, CHARACTERS, TARGETS } from "@/game/characters";
import { ENDINGS, ENDING_MAP } from "@/game/endings";
import {
  advance as advanceNode,
  choose as chooseOption,
  createInitialState,
  enterNode,
  normalizeState,
} from "@/game/engine";
import { reportScriptHealth } from "@/game/script";
import {
  mergeCodex,
  readCodex,
  readEndings,
  readSaves,
  readSettings,
  unlockEnding,
  writeSave,
  writeSettings,
  type SaveData,
  type Settings,
  type SlotId,
} from "@/game/storage";
import type { GameState } from "@/game/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Screen = "title" | "play" | "ending";

interface Toast {
  id: number;
  text: string;
  tone: "up" | "down" | "info";
}

export default function GamePage() {
  const [screen, setScreen] = useState<Screen>("title");
  const [game, setGame] = useState<GameState | null>(null);
  const [settings, setSettings] = useState<Settings>(() => readSettings());
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [saves, setSaves] = useState<Record<SlotId, SaveData | null>>(() => readSaves());
  const [endings, setEndings] = useState<string[]>(() => readEndings());
  const [codex, setCodex] = useState<string[]>(() => readCodex());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [auto, setAuto] = useState(false);
  const toastId = useRef(0);
  const savedEnding = useRef<string | null>(null);
  const [artCheck, setArtCheck] = useState(false);

  useEffect(() => {
    reportScriptHealth();
  }, []);

  // 開發預覽用：?node=c5_01 可直接跳到指定節點檢查畫面
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("art")) setArtCheck(true);
    const node = params.get("node");
    const endingId = params.get("ending");
    if (endingId) {
      const base = createInitialState();
      setGame({ ...base, endingId });
      setScreen("ending");
      return;
    }
    const panelParam = params.get("panel") as PanelId | null;
    if (node) {
      const state = enterNode(createInitialState(), node);
      setGame(state);
      setScreen("play");
    }
    if (panelParam) setPanel(panelParam);
  }, []);

  const refreshSaves = useCallback(() => setSaves(readSaves()), []);

  const pushToast = useCallback((text: string, tone: Toast["tone"] = "info") => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  // 設定持久化與音效開關
  useEffect(() => {
    writeSettings(settings);
    setAudioEnabled({ bgm: settings.bgm, sfx: settings.sfx });
    if (!settings.bgm) return;
    if (screen === "play" && game) startAmbience(game.bg);
  }, [settings, screen, game]);

  // 章節背景變化時更新氛圍音
  useEffect(() => {
    if (screen !== "play" || !game || !settings.bgm) return;
    startAmbience(game.bg);
  }, [game?.bg, screen, settings.bgm, game]);

  // 自動存檔
  useEffect(() => {
    if (!game || screen !== "play") return;
    const t = window.setTimeout(() => {
      writeSave("auto", game);
      refreshSaves();
    }, 500);
    return () => window.clearTimeout(t);
  }, [game, screen, refreshSaves]);

  // 角色檔案解鎖記錄
  useEffect(() => {
    if (!game) return;
    const keys = Object.keys(game.unlocked).filter((k) => game.unlocked[k]);
    if (keys.length) setCodex(mergeCodex(keys));
  }, [game]);

  // 進入結局
  useEffect(() => {
    if (!game || !game.endingId) return;
    if (savedEnding.current === game.endingId) return;
    savedEnding.current = game.endingId;
    const list = unlockEnding(game.endingId);
    setEndings(list);
    setAuto(false);
    playChime();
    setScreen("ending");
  }, [game]);

  const startNew = useCallback(() => {
    resumeAudio();
    playClick();
    savedEnding.current = null;
    setAuto(false);
    setGame(createInitialState({ protagonistName: "Evan Hayes" }));
    setPanel(null);
    setScreen("play");
  }, []);

  const continueGame = useCallback(() => {
    const latest = readSaves().auto;
    if (!latest) return;
    resumeAudio();
    playClick();
    savedEnding.current = null;
    setGame(normalizeState(latest.state));
    setPanel(null);
    setScreen("play");
  }, []);

  const loadSlot = useCallback((slot: SlotId) => {
    const data = readSaves()[slot];
    if (!data) return;
    resumeAudio();
    playClick();
    savedEnding.current = null;
    setGame(normalizeState(data.state));
    setPanel(null);
    setScreen("play");
  }, []);

  const saveSlot = useCallback(
    (slot: SlotId) => {
      if (!game) return;
      writeSave(slot, game);
      refreshSaves();
      playClick(0.04);
      pushToast("已儲存進度", "info");
    },
    [game, refreshSaves, pushToast],
  );

  const handleAdvance = useCallback(() => {
    if (!game) return;
    playClick(0.03);
    setGame(advanceNode(game));
  }, [game]);

  const handleChoose = useCallback(
    (index: number) => {
      if (!game) return;
      const result = chooseOption(game, index);
      setGame(result.state);
      playClick(0.05);
      TARGETS.forEach((id) => {
        const delta = result.affection[id];
        if (delta) {
          pushToast(
            `${CHARACTERS[id].name} 好感度 ${delta > 0 ? "+" : ""}${delta}`,
            delta > 0 ? "up" : "down",
          );
        }
      });
      if (result.creation) {
        pushToast(`創作力 ${result.creation > 0 ? "+" : ""}${result.creation}`, result.creation > 0 ? "up" : "down");
      }
      if (result.unlocks.length) {
        pushToast(`解鎖角色檔案 ×${result.unlocks.length}`, "info");
      }
    },
    [game, pushToast],
  );

  const goTitle = useCallback(() => {
    setPanel(null);
    setAuto(false);
    setScreen("title");
    setGame(null);
    refreshSaves();
    setEndings(readEndings());
  }, [refreshSaves]);

  const ending = useMemo(
    () => (game?.endingId ? ENDING_MAP[game.endingId] : null),
    [game?.endingId],
  );

  if (artCheck) {
    return (
      <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {Object.entries(ART.bg).map(([key, src]) => (
          <div key={key}>
            <div style={{ fontSize: 11, marginBottom: 4 }}>{key}</div>
            <img src={src} alt={key} style={{ width: "100%", height: 160, objectFit: "cover" }} />
          </div>
        ))}
        {Object.values(CHARACTERS)
          .filter((c) => c.portrait)
          .map((c) => (
            <div key={c.id}>
              <div style={{ fontSize: 11, marginBottom: 4 }}>{c.id}</div>
              <img src={c.portrait!} alt={c.name} style={{ width: "100%", height: 220, objectFit: "cover" }} />
            </div>
          ))}
        <div>
          <div style={{ fontSize: 11, marginBottom: 4 }}>title</div>
          <img src={ART.title} alt="title" style={{ width: "100%", height: 160, objectFit: "cover" }} />
        </div>
      </div>
    );
  }

  return (
    <div className={`shell layout-${settings.layoutMode}`}>
      {screen === "title" ? (
        <TitleScreen
          autoSave={saves.auto}
          endingCount={endings.length}
          totalEndings={ENDINGS.length}
          onNew={startNew}
          onContinue={continueGame}
          onLoad={() => setPanel("load")}
          onCodex={() => setPanel("codex")}
          onGallery={() => setPanel("gallery")}
          onSettings={() => setPanel("settings")}
        />
      ) : null}

      {screen === "play" && game ? (
        <PlayScreen
          state={game}
          settings={settings}
          auto={auto}
          onAdvance={handleAdvance}
          onChoose={handleChoose}
          onOpen={(p) => {
            playClick(0.03);
            setPanel(p);
          }}
          onToggleAuto={() => {
            setAuto((v) => !v);
            playClick(0.03);
          }}
        />
      ) : null}

      {screen === "ending" && ending ? (
        <EndingScreen
          ending={ending}
          collected={endings.length}
          total={ENDINGS.length}
          onTitle={goTitle}
          onGallery={() => setPanel("gallery")}
          protagonistName={game?.protagonistName}
        />
      ) : null}

      {panel === "status" && game ? <StatusPanel state={game} onClose={() => setPanel(null)} /> : null}

      {panel === "codex" ? (
        <CodexPanel state={game} codexUnlocked={codex} onClose={() => setPanel(null)} />
      ) : null}

      {panel === "save" && game ? (
        <SaveLoadPanel
          mode="save"
          saves={saves}
          onSave={saveSlot}
          onLoad={loadSlot}
          onClose={() => setPanel(null)}
          onRefresh={refreshSaves}
        />
      ) : null}

      {panel === "load" ? (
        <SaveLoadPanel
          mode="load"
          saves={saves}
          onSave={saveSlot}
          onLoad={loadSlot}
          onClose={() => setPanel(null)}
          onRefresh={refreshSaves}
        />
      ) : null}

      {panel === "backlog" && game ? (
        <BacklogPanel state={game} onClose={() => setPanel(null)} />
      ) : null}

      {panel === "settings" ? (
        <SettingsPanel
          settings={settings}
          onChange={setSettings}
          onClose={() => setPanel(null)}
          onTitle={goTitle}
          inGame={screen === "play"}
        />
      ) : null}

      {panel === "gallery" ? <GalleryPanel unlocked={endings} onClose={() => setPanel(null)} protagonistName={game?.protagonistName} /> : null}

      {panel === "menu" ? (
        <MenuPanel onClose={() => setPanel(null)} onOpen={(p) => setPanel(p)} onTitle={goTitle} />
      ) : null}

      <div className="toasts">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
