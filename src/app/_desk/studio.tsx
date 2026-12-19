"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { preload } from "react-dom";
import { Search, CornerDownLeft, X } from "lucide-react";
import type { DeskAction, Trigger } from "./desk-actions";
import { PANELS } from "./site-panels";
import ui from "./studio.module.css";

// The artwork is the control. A keyboard visitor also gets its action in words,
// including when the mobile panorama scrolls to bring the object into view.
export function DeskKeyHint({ scene }: { scene: RefObject<HTMLDivElement> }) {
  const [target, setTarget] = useState<SVGElement | null>(null);
  const hint = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = scene.current;
    if (!root) return;
    const focus = (event: FocusEvent) => {
      const el = event.target;
      if (!(el instanceof SVGElement) || !el.matches('[role="button"]:focus-visible')) return;
      // Browsers can leave a partly visible SVG control clipped in the panorama.
      const box = el.getBoundingClientRect();
      if (box.left < 8 || box.right > innerWidth - 8) {
        el.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
      }
      setTarget(el);
    };
    const clear = () => setTarget(null);
    root.addEventListener("focusin", focus);
    root.addEventListener("focusout", clear);
    root.addEventListener("pointerdown", clear);
    return () => {
      root.removeEventListener("focusin", focus);
      root.removeEventListener("focusout", clear);
      root.removeEventListener("pointerdown", clear);
    };
  }, [scene]);

  useLayoutEffect(() => {
    const label = hint.current;
    if (!target || !label) return;
    const position = () => {
      const box = target.getBoundingClientRect();
      const margin = label.offsetWidth / 2 + 8;
      label.style.left = Math.max(margin, Math.min(innerWidth - margin, box.left + box.width / 2)) + "px";
      label.style.top = (box.top - 10) + "px";
    };
    position();
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    return () => {
      window.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
    };
  }, [target]);

  return target && <span ref={hint} className={ui.keyHint} aria-hidden="true">
    {target.getAttribute("data-hint") || target.getAttribute("aria-label")}
  </span>;
}

type Choice = { name: string; group: string; action: DeskAction };
const choices: Choice[] = [
  ...PANELS.map(p => ({ name: p.title, group: "Portfolio", action: p.id })),
  { name: "Leave a note", group: "Pens", action: "note" },
  { name: "Pick a song", group: "Speaker", action: "music" },
  { name: "Open calendar", group: "Calendar", action: "calendar" },
];

export function Finder({ run, close, source }: { run: Trigger; close: () => void; source: HTMLElement | SVGElement }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [query, search] = useState("");
  const [selected, select] = useState(0);
  const results = choices.filter(c => (c.name + " " + c.group).toLowerCase().includes(query.toLowerCase().trim()));
  useEffect(() => {
    const el = modal.current!;
    el.showModal();
    el.querySelector("input")?.focus();
    return () => el.close();
  }, []);
  useEffect(() => {
    modal.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: "nearest" });
  }, [selected, query]);
  function choose(c: Choice) {
    close();
    run(c.action, source);
  }
  return <dialog ref={modal} className={ui.finder} aria-label="Search Diya’s desk" onCancel={close}
    onClick={e => { if (e.target === modal.current) close(); }}>
    <div className={ui.searchBar}>
      <Search size={20} aria-hidden="true" />
      <input type="text" role="combobox" aria-label="Search sections or desk objects" aria-autocomplete="list"
        aria-expanded="true" aria-controls="desk-results" aria-activedescendant={results.length ? "choice-" + selected : undefined}
        value={query} onChange={e => { search(e.target.value); select(0); }} placeholder="Search my desk…"
        onKeyDown={e => {
          if (results.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            select((selected + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
          }
          if (e.key === "Enter" && results[selected]) choose(results[selected]);
        }} />
      <button type="button" onClick={close} aria-label="Close search"><X size={19} /></button>
    </div>
    <div id="desk-results" role="listbox" aria-label="Results" className={ui.options}>
      {results.map((r,i) => <button type="button" role="option" key={r.group + r.name} id={"choice-" + i}
        tabIndex={-1} aria-selected={selected === i} onClick={() => choose(r)}>
        <span>{r.name}</span><small>{r.group}</small>{selected === i && <CornerDownLeft size={15} />}
      </button>)}
      {!results.length && <p role="status">Try “experience”, “music” or “note”.</p>}
    </div>
  </dialog>;
}

// The first paint is already centered in CSS. Hand off to native scrolling at the
// same position, then recenter only when the available horizontal travel changes.
export function usePanorama(scene: RefObject<HTMLDivElement>, viewport: RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const el = scene.current, view = viewport.current;
    if (!el || !view) return;
    let previousCenter: number | undefined;
    const place = () => {
      const center = (el.getBoundingClientRect().width - view.clientWidth) / 2;
      if (center === previousCenter) return;
      view.scrollLeft = center;
      previousCenter = center;
    };
    view.dataset.pannable = "";
    place();
    const watch = new ResizeObserver(place);
    watch.observe(view);
    watch.observe(el);
    return () => watch.disconnect();
  }, [scene,viewport]);
}

// Small flecks of light drifting against the evening sky.
export function EveningSky() {
  preload("/concepts/desk/delhi-evening.webp?v=2", { as: "image", fetchPriority: "high" });
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    // Paint once, then let the compositor drift the layer above the wall.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = "rgba(255,212,134," + (.1 + .27 * Math.random()) + ")";
      ctx.beginPath();
      ctx.arc(Math.random() * el.width, Math.random() * el.height, .55 + Math.random(), 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);
  return <div className={ui.art} aria-hidden="true">
    <canvas ref={canvas} width={900} height={760} />
  </div>;
}
