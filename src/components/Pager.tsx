"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import RichText from "./RichText";
import styles from "./Pager.module.css";

export type PagerDocument = { title: string; lines: string[] };

const WHEEL_PIXELS_PER_LINE = 40;

/** A vim/less-style viewer: shows a window of lines starting at `top`. */
export default function Pager({ title, lines, onClose }: PagerDocument & { onClose: () => void }) {
  const [top, setTop] = useState(0);
  const [visible, setVisible] = useState(lines.length);
  const viewportRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wheel = useRef(0);

  // Scroll the first line into place, then count how many lines fully fit.
  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const first = lineRefs.current[top];
    if (!viewport || !first) return;
    viewport.scrollTop = first.offsetTop;
    const bottom = first.offsetTop + viewport.clientHeight;
    let count = 0;
    for (let i = top; i < lines.length; i++) {
      const line = lineRefs.current[i];
      if (!line || line.offsetTop + line.offsetHeight > bottom) break;
      count++;
    }
    setVisible(Math.max(count, 1));
  }, [top, lines.length]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scroll = useCallback(
    (delta: number) =>
      setTop((t) => {
        if (delta > 0 && t + visible >= lines.length) return t; // already showing the end
        return Math.max(0, Math.min(t + delta, lines.length - 1));
      }),
    [visible, lines.length],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const page = e.shiftKey ? visible : 1;
      switch (e.key) {
        case "ArrowDown":
        case "j":
          scroll(page);
          break;
        case "ArrowUp":
        case "k":
          scroll(-page);
          break;
        case "PageDown":
        case " ":
          scroll(visible);
          break;
        case "PageUp":
          scroll(-visible);
          break;
        case "Escape":
        case "q":
          onClose();
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scroll, visible, onClose]);

  const onWheel = (e: React.WheelEvent) => {
    wheel.current += e.deltaY;
    const steps = Math.trunc(wheel.current / WHEEL_PIXELS_PER_LINE);
    if (steps !== 0) {
      wheel.current -= steps * WHEEL_PIXELS_PER_LINE;
      scroll(steps);
    }
  };

  const digits = String(lines.length).length;
  const pad = (n: number) => String(n).padStart(digits, "0");

  return (
    <div className={styles.pager}>
      <div className={styles.title}>{title}</div>
      <div className={styles.viewport} ref={viewportRef} onWheel={onWheel}>
        {lines.map((line, i) => (
          <div
            key={i}
            className={styles.line}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
          >
            <span className={styles.lineNumber}>{i + 1}</span>
            <p>
              <RichText text={line} />
            </p>
          </div>
        ))}
        {/* Room to scroll the last lines to the top, like vim/less, so scrollTop is never clamped. */}
        <div className={styles.endSpacer} />
      </div>
      <div className={styles.status}>
        <button type="button" onClick={onClose}>
          ESC: quit
        </button>
        <span>▲▼: scroll up/down</span>
        <span>shift + ▲▼: page up/down</span>
        <span>
          Lines {pad(top + 1)}-{pad(Math.min(top + visible, lines.length))} / {lines.length}
        </span>
      </div>
    </div>
  );
}
