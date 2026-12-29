import { ART } from "@/game/characters";
import { formatTime, type SaveData } from "@/game/storage";
import { Waveform } from "./Chrome";

interface Props {
  autoSave: SaveData | null;
  endingCount: number;
  totalEndings: number;
  onNew: () => void;
  onContinue: () => void;
  onLoad: () => void;
  onCodex: () => void;
  onGallery: () => void;
  onSettings: () => void;
}

export default function TitleScreen({ autoSave, endingCount, totalEndings, onNew, onContinue, onLoad, onCodex, onGallery, onSettings }: Props) {
  const items = [
    { key: "new", label: "開始新遊戲", meta: "", onClick: onNew, disabled: false },
    { key: "continue", label: "繼續遊戲", meta: autoSave ? formatTime(autoSave.savedAt) : "尚無存檔", onClick: onContinue, disabled: !autoSave },
    { key: "load", label: "讀取存檔", meta: "SLOT 01—03", onClick: onLoad, disabled: false },
    { key: "codex", label: "角色資料", meta: "PERSONNEL", onClick: onCodex, disabled: false },
    { key: "gallery", label: "結局收藏", meta: `${endingCount} / ${totalEndings}`, onClick: onGallery, disabled: false },
    { key: "settings", label: "遊戲設定", meta: "CONFIG", onClick: onSettings, disabled: false },
  ];

  return (
    <div className="title-screen">
      <div className="title-panel">
        <div className="title-mark"><Waveform className="h-[18px] w-[54px] text-[var(--ice)]" /><span>LONDON · GREYHAVEN</span></div>
        <div className="title-block fade-up">
          <h1>潮聲之間<small>BETWEEN THE TIDES</small></h1>
          <p className="title-sub">我一直以為離開就能換一個名字。<br />直到海風吹過來，才發現舊的自己還在岸上。</p>
          <nav className="menu-list">{items.map((item, i) => <button key={item.key} className="menu-item" onClick={item.onClick} disabled={item.disabled}><span className="num">{String(i + 1).padStart(2, "0")}</span><span className="label">{item.label}</span>{item.meta ? <span className="meta">{item.meta}</span> : null}</button>)}</nav>
        </div>
        <div className="title-foot"><div>單人遊玩 · 繁體中文<br />建議戴上耳機</div><div style={{ textAlign: "right" }}>VER 2.0<br />GREYHAVEN · BETWEEN THE TIDES</div></div>
      </div>
      <div className="title-visual"><img src={ART.title} alt="海堤與城市的黃昏" /><div className="visual-caption">TIDES SHIFT, SO DO YOU.<br />潮水退去之前，決定你想留下誰的聲音。</div></div>
    </div>
  );
}
