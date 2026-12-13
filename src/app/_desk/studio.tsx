"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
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

// Keep the little rack of photos on the wall even when the desk is viewed in portrait.
// SVG lengths are in the original illustration's coordinate system.
export function usePanorama(scene: RefObject<HTMLDivElement>, viewport: RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const el = scene.current, view = viewport.current;
    if (!el || !view) return;
    const wood = el.querySelector<HTMLElement>("[data-desk-top]");
    let previousCenter: number | undefined;
    function place() {
      if (!el || !view) return;
      const width = el.offsetWidth, height = el.offsetHeight;
      const mobile = getComputedStyle(view).overflowX === "auto";
      const unit = 2046 / width;
      // Reserve 7 SVG units for the speaker feet and 8px below the handwritten label.
      if (wood) {
        const available = (wood.offsetHeight - 8) * unit - 7;
        el.style.setProperty("--lettering-scale", String(Math.min(1, available / 74)));
      }
      // Open on the MacBook and leave the panorama free to pan in either direction.
      const center = mobile ? (width - view.clientWidth) / 2 : 0;
      if (center !== previousCenter) {
        view.scrollLeft = center;
        previousCenter = center;
      }
      const rackCenter = center + Math.max(.11 * width, .245 * view.offsetWidth);
      const shift = mobile ? rackCenter * unit - 1078.5 : 0;
      const y = 639 - (mobile ? .553 : Math.max(.50, .279 * width / height)) * height * unit;
      el.style.setProperty("--label-y", 560 - (.503 * height * unit) + "px");
      el.style.setProperty("--rack-x", shift + "px");
      el.style.setProperty("--rack-y", y + "px");
    }
    place();
    const watch = new ResizeObserver(place);
    watch.observe(view);
    watch.observe(el);
    if (wood) watch.observe(wood);
    return () => watch.disconnect();
  }, [scene,viewport]);
}

// Small flecks of light drifting against the evening sky.
export function EveningSky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, frame = 0, last = 0;
    const specks = Array.from({length: 50}, () => [Math.random(),Math.random(),Math.random()]);
    const resize = new ResizeObserver(() => {
      w = el.width = el.clientWidth;
      h = el.height = el.clientHeight;
    });
    resize.observe(el);
    function draw(t: number) {
      if (!ctx) return;
      frame = requestAnimationFrame(draw);
      if (t - last < 50) return;
      last = t;
      ctx.clearRect(0,0,w,h);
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
      ctx?.clearRect(0,0,w,h);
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
