"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { preload } from "react-dom";
import { Search, CornerDownLeft, X } from "lucide-react";
import type { DeskAction, Trigger } from "./desk-actions";
import { PANELS } from "./site-panels";
import ui from "./studio.module.css";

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
  preload("/concepts/desk/delhi-evening.webp", { as: "image", fetchPriority: "high" });
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, frame = 0, last = 0;
    const specks = Array.from({length: 50}, () => [Math.random(),Math.random(),Math.random()]);
    const resize = new ResizeObserver(([entry]) => {
      w = entry.contentRect.width;
      h = entry.contentRect.height;
      // The lights occupy only the upper-left portion of the illustration.
      el.width = el.clientWidth;
      el.height = el.clientHeight;
    });
    resize.observe(el.parentElement!);
    function draw(t: number) {
      if (!ctx) return;
      frame = requestAnimationFrame(draw);
      if (t - last < 50) return;
      last = t;
      ctx.clearRect(0,0,el.width,el.height);
      for (const [x,y,k] of specks) {
        const phase = t*.00042 + 46*x;
        ctx.fillStyle = "rgba(255,212,134," + (.21+.18*Math.sin(phase)) + ")";
        ctx.beginPath();
        ctx.arc((.06+x*.56)*w + 12*Math.cos(phase), (.8-((y+t*.000015)%1)*.7)*h, .55 + k*1.1, 0,Math.PI*2);
        ctx.fill();
      }
    }
    function update() {
      cancelAnimationFrame(frame);
      ctx?.clearRect(0,0,el.width,el.height);
      if (!reduce.matches) frame = requestAnimationFrame(draw);
    }
    reduce.addEventListener("change",update);
    update();
    return () => { cancelAnimationFrame(frame); reduce.removeEventListener("change",update); resize.disconnect(); };
  },[]);
  return <div className={ui.art} aria-hidden="true">
    <canvas ref={canvas} />
  </div>;
}
