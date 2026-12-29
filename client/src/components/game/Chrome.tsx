import type { ReactNode } from "react";
import { useEffect } from "react";

export function Modal({
  title,
  sub,
  onClose,
  children,
  narrow,
}: {
  title: string;
  sub?: string;
  onClose: () => void;
  children: ReactNode;
  narrow?: boolean;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose}>
      <div
        className={`modal-card${narrow ? " narrow" : ""}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            {sub ? <div className="sub" style={{ marginTop: 6 }}>{sub}</div> : null}
          </div>
          <button className="close-x" onClick={onClose} aria-label="關閉">
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function Waveform({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 40" fill="none" aria-hidden="true">
      <path
        d="M0 20 H34 L40 20 L44 11 L50 29 L56 16 L62 24 L68 20 H104 L110 20 L116 6 L122 34 L128 14 L134 26 L140 20 H182 L188 20 L194 13 L200 27 L206 18 L212 22 L218 20 H256 L262 20 L268 9 L274 31 L280 15 L286 25 L292 20 H320"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Rule({ style }: { style?: React.CSSProperties }) {
  return <div className="rule" style={style} />;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="eyebrow" style={{ marginBottom: 10 }}>{children}</div>;
}
