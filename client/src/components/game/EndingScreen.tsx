import { ART, BG_LABEL } from "@/game/characters";
import { ENDING_TYPE_LABEL } from "@/game/endings";
import type { EndingDef } from "@/game/types";
import { useEffect, useState } from "react";
import { Waveform } from "./Chrome";

export default function EndingScreen({
  ending,
  collected,
  total,
  onTitle,
  onGallery,
  protagonistName,
}: {
  ending: EndingDef;
  collected: number;
  total: number;
  onTitle: () => void;
  onGallery: () => void;
  protagonistName?: string;
}) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    setVisible(0);
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setVisible(i);
      if (i >= ending.paragraphs.length) window.clearInterval(timer);
    }, 900);
    return () => window.clearInterval(timer);
  }, [ending.id, ending.paragraphs.length]);

  return (
    <div className="ending-screen">
      <div className="ending-text">
        <div className="ending-badge">
          <Waveform className="h-[14px] w-[44px] text-[var(--ice)]" />
          ENDING {String(ending.index).padStart(2, "0")} / {ENDING_TYPE_LABEL[ending.type]}
        </div>
        <h1 className="ending-title fade-up">{ending.name}</h1>
        <div className="ending-tag">{ending.tagline}</div>

        <div className="ending-body">
          {ending.paragraphs.slice(0, visible).map((p, i) => (
            <p key={i} className="fade-up">
              {p.replaceAll("{{protagonist}}", protagonistName || "Evan Hayes")}
            </p>
          ))}
        </div>

        <div
          style={{
            marginTop: 28,
            paddingTop: 18,
            borderTop: "1px solid var(--line)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <button className="btn btn-solid" onClick={onTitle}>
            回到標題
          </button>
          <button className="btn" onClick={onGallery}>
            結局收藏 {collected} / {total}
          </button>
          <span style={{ fontSize: 10, letterSpacing: "0.2em", color: "var(--ink-mute)", marginLeft: "auto" }}>
            {BG_LABEL[ending.bg]}
          </span>
        </div>
      </div>

      <div className="ending-visual">
        <img src={ART.bg[ending.bg]} alt={BG_LABEL[ending.bg]} />
      </div>
    </div>
  );
}
