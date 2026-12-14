"use client";

import { memo, useEffect, useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import type Lenis from "lenis";
import {
  ArrowUpRight, BriefcaseBusiness, Code2, Cpu, Database, Download,
  FileText, Github, Layers3, Linkedin, Mail, Terminal, UserRound, X,
} from "lucide-react";
import About from "./about";
import type { Trigger } from "./desk-actions";
import { achievements, experience, leadershipRoles, profile, skills } from "./content";
import { useDeskLayout } from "./editable";
import styles from "./site-panels.module.css";

export const PANELS = [
  { id: "about", label: "About", title: "About me", Icon: UserRound, Page: memo(About) },
  { id: "experience", label: "Experience", title: "Experience", Icon: BriefcaseBusiness, Page: memo(Experience) },
  { id: "stack", label: "Stack", title: "Tech stack", Icon: Layers3, Page: memo(Stack) },
  { id: "socials", label: "Contact", title: "Contact", Icon: Mail, Page: memo(Socials) },
] as const;
export type PanelId = (typeof PANELS)[number]["id"];

type NavProps = {
  open: boolean;
  visited: PanelId[];
  run: Trigger;
  onSelect: (id: PanelId) => void;
  onClose: () => void;
  children?: ReactNode;
};

// One persistent bar serves as the desk navigation and the open notebook's tab list.
export function SiteNav({ open, visited, run, onSelect, onClose, children }: NavProps) {
  const { editing } = useDeskLayout();
  const active = visited[0] ?? "about";
  const current = open ? active : null;
  const index = PANELS.findIndex(panel => panel.id === active);
  const shell = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!current) return;
    tabs.current[index]?.focus({ preventScroll: true });
    const wrapper = document.getElementById("page-" + current);
    if (!wrapper) return;
    return smoothCardScroll(wrapper);
  }, [current, index]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = previous; };
  }, [open]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!current) return;
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "Tab") {
      const controls = shell.current?.querySelectorAll<HTMLElement>(
        '[role="tab"][aria-selected="true"],button[aria-label="Close"],[role="tabpanel"][aria-hidden="false"],[role="tabpanel"][aria-hidden="false"] :is(a[href],button:enabled)'
      );
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    } else if (!event.altKey && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
      // Arrow keys work even after following a link. Keep Home/End for scrolling on the page.
      if (event.target !== tabs.current[index] && !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      const n = PANELS.length;
      const target = { ArrowRight: (index + 1) % n, ArrowLeft: (index + n - 1) % n,
        Home: 0, End: n - 1 }[event.key];
      if (target !== undefined) {
        event.preventDefault();
        onSelect(PANELS[target].id);
      }
    }
  }

  return <div ref={shell} className={styles.shell} data-open={open}
    style={{ "--page": index } as CSSProperties}
    role={open ? "dialog" : undefined} aria-modal={open || undefined}
    aria-label={open ? PANELS[index].title : undefined}
    onKeyDown={onKeyDown} onClick={event => {
      if (open && event.target === event.currentTarget) onClose();
    }}>
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Sections" role={open ? "tablist" : undefined}>
        {PANELS.map(({ id, label, Icon }, i) => <button
          key={id} id={`nav-${id}`} type="button" data-active={active === id}
          ref={el => { tabs.current[i] = el; }} disabled={editing}
          role={open ? "tab" : undefined} aria-label={label} title={label}
          aria-haspopup={open ? undefined : "dialog"}
          aria-selected={open ? current === id : undefined}
          aria-controls={open ? `page-${id}` : undefined}
          tabIndex={!open || current === id ? 0 : -1}
          onClick={e => open ? onSelect(id) : run(id, e.currentTarget)}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </button>)}
      </nav>
      <button type="button" className={styles.close} aria-label="Close" disabled={!open} aria-hidden={!open} onClick={onClose}><X /></button>
      {!open && children}
    </header>
    {/* Keep one surface through open, switch and close. Defer its contents until first use. */}
    <div className={styles.paper} aria-hidden={open ? undefined : true}>
      {visited.length > 0 && <div className={styles.window}
        onTouchStart={event => {
          const t = event.touches[0];
          swipe.current = event.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={event => {
          const from = swipe.current;
          swipe.current = null;
          if (!from) return;
          const t = event.changedTouches[0];
          const dx = t.clientX - from.x;
          if (Math.abs(dx) < 50 || Math.abs(dx) < 1.6 * Math.abs(t.clientY - from.y)) return;
          const next = PANELS[index + (dx < 0 ? 1 : -1)];
          if (next) onSelect(next.id);
        }}>
        {PANELS.map(({ id, Page }) => <section key={id} id={`page-${id}`} role="tabpanel"
          className={id === "about" ? `${styles.page} ${styles.postcard}` : styles.page}
          aria-labelledby={`nav-${id}`} aria-hidden={active !== id}
          ref={el => { if (el) el.inert = current !== id; }}
          tabIndex={current === id ? 0 : -1}>
          {visited.includes(id) && <Page />}
        </section>)}
      </div>}
    </div>
  </div>;
}

// Smooth only a scrollable card on wheel-driven devices. The desk, touch swipes
// and keyboard keep native scrolling. No Lenis code on the initial page load.
function smoothCardScroll(wrapper: HTMLElement) {
  const allow = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  let scroll: Lenis | undefined;
  let disposed = false;
  const update = () => {
    if (!allow.matches) {
      scroll?.destroy();
      scroll = undefined;
      return;
    }
    if (scroll || wrapper.scrollHeight <= wrapper.clientHeight) return;
    import("lenis").then(({ default: Lenis }) => {
      if (disposed || !allow.matches || scroll) return;
      scroll = new Lenis({
        wrapper, content: wrapper, autoRaf: true, autoResize: false, naiveDimensions: true,
        lerp: .24, syncTouch: false,
      });
    }).catch(() => { /* Native overflow still works if the optional chunk is offline. */ });
  };
  const size = new ResizeObserver(update);
  size.observe(wrapper);
  allow.addEventListener("change", update);
  return () => {
    disposed = true;
    size.disconnect();
    allow.removeEventListener("change", update);
    scroll?.destroy();
  };
}

function Experience() {
  return <>
    <div className={styles.titleRow}><h2>Experience</h2>
      <a href={profile.resume} download="Diya-Virmani-Resume.pdf"><Download /> Résumé</a>
    </div>
    <ol className={styles.jobs}>
      {experience.map(job => <li key={job.company}>
        <div className={styles.jobHead}><h3>{job.company}</h3><span className={styles.dates}>{job.date}</span></div>
        <strong>{job.role}</strong>
        {job.location && <span className={styles.location}> · {job.location}</span>}
        {job.items.map(item => <p key={item}>{item}</p>)}
      </li>)}
    </ol>
    <h3>Leadership</h3>
    {leadershipRoles.map(position => <div key={position.role} className={styles.lead}>
      <strong>{position.role}</strong><p>{position.organization} · {position.date}</p>
      {position.items.map(item => <p key={item}>{item}</p>)}
    </div>)}
    <h3>Awards &amp; hackathons</h3>
    <ul className={styles.awards}>
      {achievements.map(item => <li key={item.name}><span>{item.name}</span><strong>{item.result}</strong></li>)}
    </ul>
  </>;
}

const stackIcons = [Cpu, Code2, Database, Terminal];
function Stack() {
  return <>
    <h2>Tech stack</h2>
    <div className={styles.groups}>
      {skills.map((group, i) => {
        const Icon = stackIcons[i];
        return <section key={group.name}>
          <Icon aria-hidden="true" />
          <h3>{group.name}</h3>
          <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
        </section>;
      })}
    </div>
  </>;
}

function Socials() {
  return <>
    <h2>Get in touch</h2>
    <p className={styles.hand}>Write to me or find me online.</p>
    <ul className={styles.socials}>
      <li><a href={`mailto:${profile.email}`}><Mail /><span><strong>Email</strong>{profile.email}</span><ArrowUpRight /></a></li>
      <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github /><span><strong>GitHub</strong>github.com/{profile.githubUsername}</span><ArrowUpRight /></a></li>
      <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /><span><strong>LinkedIn</strong>in/diya-virmani</span><ArrowUpRight /></a></li>
      <li><a href={profile.resume} download="Diya-Virmani-Resume.pdf"><FileText /><span><strong>Résumé</strong>Download PDF</span><Download /></a></li>
    </ul>
  </>;
}
